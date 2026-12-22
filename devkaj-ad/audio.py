"""Builds the soundtrack: the voiceover plus sound effects and a music bed, both
synthesized here (nothing to license). Writes build/music.wav (with the bed) and
build/nomusic.wav (without), at -14 LUFS.

    python3 audio.py voice.mp3
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

SR, BEAT = 44100, 60 / 104
ROOT = Path(__file__).parent
SCENES, DURATION = json.loads(subprocess.check_output(['node', '-p', (
    'const s = require("./scenes"); JSON.stringify([s.SCENES.map(x => [x.from, x.tr]), s.DURATION])')], cwd=ROOT))
rng = np.random.default_rng(1)


def secs(length):
    return np.arange(int(length * SR)) / SR


def sine(freq, length):
    return np.sin(2 * np.pi * freq * secs(length))


def sweep(start, end, length):
    freq = start * (end / start) ** (secs(length) / length)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR)


def noise(length):
    return rng.uniform(-1, 1, int(length * SR))


def decay(x, rate):
    x = x * np.exp(-rate * np.arange(len(x)) / SR)
    edge = min(len(x) // 2, SR // 500)
    x[:edge] *= np.linspace(0, 1, edge)
    x[-edge:] *= np.linspace(1, 0, edge)
    return x


def swell(x, attack, release):
    a, r = int(attack * SR), int(release * SR)
    x = x.copy()
    x[:a] *= np.linspace(0, 1, a)
    x[-r:] *= np.linspace(1, 0, r)
    return x


def lowpass(x, cutoff):
    """One-pole filter; the cutoff may vary per sample."""
    k = 1 - np.exp(-2 * np.pi * np.broadcast_to(cutoff, x.shape) / SR)
    y, state = [], 0.
    for value, a in zip(x.tolist(), k.tolist()):
        state += a * (value - state)
        y.append(state)
    return np.array(y)


def add(track, at, sound, gain):
    start = int(at * SR)
    part = sound[:max(0, len(track) - start)]
    track[start:start + len(part)] += part * gain


# sound effects
def whoosh(length=.46):
    shape = np.sin(np.pi * secs(length) / length) ** 2
    return lowpass(noise(length), 300 + 5200 * shape) * shape


def impact():
    boom = decay(sweep(140, 36, 1.1), 3.5)
    return boom + .5 * decay(lowpass(noise(1.1), 1200), 8)


def scratch():
    t = secs(.6)
    freq = np.abs(520 + 420 * np.sin(2 * np.pi * 5 * t))
    saw = 2 * (np.cumsum(freq) / SR % 1) - 1
    return swell(lowpass(.7 * saw + .5 * noise(.6), 2600), .005, .12)


def buzz():
    return swell(lowpass(np.sign(sine(150, .16)), 1400), .004, .03)


def ring():
    burst = swell((sine(880, .09) + sine(960, .09)) / 2, .004, .01)
    return np.concatenate([burst, np.zeros(SR // 25), burst])


def pop():
    return decay(sweep(360, 1000, .09), 28)


def coin():
    return decay(sine(988, .45) + np.concatenate([np.zeros(SR // 20), sine(1319, .4)]), 9) / 2


def chime():
    return decay(sine(880, .8) + .6 * sine(1318.5, .8) + .3 * sine(1760, .8), 5.5) / 1.9


def ting():
    return np.concatenate([decay(sine(1568, .09), 16), decay(sine(2093, .32), 12)])


def tick():
    return decay(np.diff(noise(.03)), 220)


def key(digit):
    low = [941, 697, 697, 697, 770, 770, 770, 852, 852, 852][digit]
    high = [1336, 1209, 1336, 1477, 1209, 1336, 1477, 1209, 1336, 1477][digit]
    return swell((sine(low, .13) + sine(high, .13)) / 2, .004, .04)


def effects(length):
    track = np.zeros(length)
    for at, transition in SCENES[1:]:
        add(track, at - .2, whoosh(.62 if transition == 'wipe' else .46), .22)
    for at, gain in [(0, .5), (17.56, .5), (36.42, .35), (45.3, .35), (48.9, .3)]:
        add(track, at, impact(), gain)
    add(track, 1.34, scratch(), .22)
    add(track, 16.55, swell(lowpass(noise(1.0), np.linspace(200, 7000, SR)), .9, .02), .2)
    for sound, gain, times in [
        (pop(), .2, [.46, .88, 3.08, 3.44, 6.89, 8.25, 19.05, 19.35, 19.65, 20.95, 21.17, 21.39, 21.61,
                     27.1, 27.55, 28.15, 28.86, 28.94, 29.02, 33.8, 46.22, 47.08, 47.92, 49.3, 50.3]),
        (buzz(), .14, [4.55, 4.75, 4.95, 42.4]),
        (coin(), .17, [9.0, 9.25, 9.5, 9.75]),
        (ring(), .11, [10.79, 11.34, 11.84, 12.34]),
        (chime(), .14, [23.58, 24.2, 24.9, 25.48, 26.3, 29.15, 43.6]),
        (ting(), .2, [34.75, 35.64]),
        (tick(), .5, [*np.arange(20.0, 20.9, .06), 50.32]),
    ]:
        for at in times:
            add(track, at, sound, gain)
    for number, start, step in [('01836', 36.55, .27), ('804419', 38.25, .26)]:
        for i, digit in enumerate(number):
            add(track, start + i * step, key(int(digit)), .12)
    return track


# music bed: a hook beat, silence on "but…", a tense pulse, then a full groove
def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def pad(chord, length):
    voices = sum(sine(hz(n), length) + .5 * sine(hz(n) * 1.006, length) + .15 * sine(hz(n) * 2, length) for n in chord)
    return swell(voices / len(chord), .35, .35)


def pluck(note, length=.24):
    return decay(sine(hz(note), length) + .25 * sine(hz(note) * 3, length), 14)


def kick():
    return decay(sweep(125, 45, .28), 14)


def clap():
    return decay(np.diff(noise(.2)), 26)


def hat():
    return decay(np.diff(noise(.06), 2), 90) / 4


def music(length):
    track = np.zeros(length)
    am, f, c, g = [57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]

    for beat in range(3):
        add(track, beat * BEAT * .75, kick(), .8)
    for i, note in enumerate([69, 72, 76, 81, 76, 81, 84, 88]):
        add(track, i * BEAT / 4, pluck(note), .25)

    for bar, at in enumerate(np.arange(2.1, 16.6, 4 * BEAT)):
        chord = [am, f][bar % 2]
        add(track, at, pad([n - 12 for n in chord], min(4 * BEAT, 17.1 - at)), .35)
        for beat in np.arange(0, 4):
            if at + beat * BEAT < 16.8:
                add(track, at + beat * BEAT, tick(), .25)
                if beat % 2 == 0:
                    add(track, at + beat * BEAT, kick(), .45)
                    add(track, at + beat * BEAT + .17, kick(), .3)

    drop = 17.56
    for bar, at in enumerate(np.arange(drop, DURATION, 4 * BEAT)):
        chord = [c, g, am, f][bar % 4]
        add(track, at, pad(chord, 4 * BEAT), .28)
        for eighth in range(8):
            t = at + eighth * BEAT / 2
            add(track, t, pluck(chord[0] - 24, .28), .42)
            add(track, t, pluck(chord[[0, 1, 2, 1, 0, 2, 1, 2][eighth]] + 12), .16)
            if eighth % 2:
                add(track, t, hat(), .5)
            else:
                add(track, t, kick(), .6)
                if eighth % 4 == 2:
                    add(track, t, clap(), .28)

    tail = int(1.6 * SR)
    track[-tail:] *= np.linspace(1, 0, tail)
    return track


def ffmpeg(*args, **kwargs):
    return subprocess.run(['ffmpeg', '-hide_banner', '-y', *args], check=True, capture_output=True, **kwargs)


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


chain = 'highpass=f=70,acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=6dB,alimiter=limit=0.7:level=false'
decoded = ffmpeg('-i', sys.argv[1], '-af', chain, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-').stdout
length = int(DURATION * SR)
voice = np.zeros(length)
add(voice, 0, np.frombuffer(decoded, np.float32), 1)

# Duck the bed under speech.
speaking = np.convolve(np.abs(voice), np.ones(SR // 5) / (SR // 5), 'same')
bed = music(length) * (.19 - .11 * np.clip(speaking / .05, 0, 1))
dry = voice + effects(length) * .8

(ROOT / 'build').mkdir(exist_ok=True)
master(dry + bed, ROOT / 'build/music.wav')
master(dry, ROOT / 'build/nomusic.wav')
