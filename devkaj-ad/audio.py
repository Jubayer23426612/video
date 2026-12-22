"""Builds the soundtrack: the voiceover in front, with quiet sound effects and a
music bed that both drop further while someone speaks. Reads the recordings
build.sh fetches into build/audio/ and writes build/music.wav (with the bed) and
build/nomusic.wav (without), at -14 LUFS.

    python3 audio.py voice.mp3
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 44100
ROOT = Path(__file__).parent
SCENES, SFX, DURATION = json.loads(subprocess.check_output(['node', '-p', (
    'const s = require("./scenes"); JSON.stringify([s.SCENES.map(x => [x.from, x.tr]), s.SFX, s.DURATION])')], cwd=ROOT))

# Effect peaks, in dB below the voice's peak.
EFFECTS = {'whoosh': -18, 'pop': -19, 'message': -17, 'impact': -14}
# Music loudness against the voice in the pauses, and how much further speech pushes
# the music and effects down.
MUSIC_DB, DUCK_DB = -16, -6


def ffmpeg(*args, **kwargs):
    return subprocess.run(['ffmpeg', '-hide_banner', '-y', *args], check=True, capture_output=True, **kwargs)


def decode(path, filters='anull'):
    pcm = ffmpeg('-i', path, '-af', filters, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-').stdout
    return np.frombuffer(pcm, np.float32).copy()


def amp(db):
    return 10 ** (db / 20)


def rms(x):
    return np.sqrt(np.mean(x ** 2))


def fade(x, seconds):
    n = min(len(x), int(seconds * SR))
    x[len(x) - n:] *= np.linspace(1, 0, n)
    return x


def add(track, start, sound):
    """Mixes sound in from sample `start`, which may be before the track begins."""
    part = sound[max(0, -start):len(track) - start]
    start = max(0, start)
    track[start:start + len(part)] += part


def effects(length, peak):
    """Every effect, placed so that its loudest instant lands on its time."""
    whooshes = [at + .1 for at, transition in SCENES[1:] if transition in ('whip', 'push', 'wipe')]
    track = np.zeros(length)
    for name, level in EFFECTS.items():
        sound = fade(decode(ROOT / f'build/audio/{name}.mp3')[:int(1.6 * SR)], .5)
        loudest = np.abs(sound).argmax()
        sound *= amp(level) * peak / abs(sound[loudest])
        for at in SFX.get(name, whooshes):
            add(track, int(at * SR) - loudest, sound)
    return track


def loudness(path):
    report = ffmpeg('-i', path, '-af', 'ebur128', '-f', 'null', '-').stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', report)[-1])


def master(mix, path):
    raw = path.with_suffix('.raw.wav')
    ffmpeg('-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', raw,
           input=mix.astype(np.float32).tobytes())
    gain = -14 - loudness(raw)
    for _ in range(3):
        ffmpeg('-i', raw, '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.8:level=false,aresample=48000', path)
        gain += -14 - loudness(path)
    raw.unlink()
    print(f'{path.name}: {loudness(path):.1f} LUFS')


length = int(DURATION * SR)
voice = np.zeros(length)
add(voice, 0, decode(sys.argv[1], 'highpass=f=70,acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=6dB,'
                                  'alimiter=limit=0.7:level=false'))
voice *= .7 / np.abs(voice).max()  # so that a quiet recording still counts as speech below

envelope = np.convolve(np.abs(voice), np.ones(SR // 5) / (SR // 5), 'same')
duck = amp(DUCK_DB) ** np.clip(envelope / .05, 0, 1)

music = decode(ROOT / 'build/audio/music.mp3')[:length]
music *= amp(MUSIC_DB) * rms(voice[envelope > .05]) / rms(music)
music = fade(music, 2) * duck

dry = voice + effects(length, np.abs(voice).max()) * duck
master(dry + music, ROOT / 'build/music.wav')
master(dry, ROOT / 'build/nomusic.wav')
