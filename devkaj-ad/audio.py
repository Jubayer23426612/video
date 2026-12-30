"""Builds the soundtrack: the voiceover in front, with quiet sound effects and a
music bed that both drop further while someone speaks. Synthesizes all cues
from the picture edit and writes build/music.wav (with the bed) and
build/nomusic.wav (without), at -14 LUFS.

    python3 audio.py voice.mp3
"""
import os
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 44100
ROOT = Path(__file__).parent
SUPPLY = os.getenv('SUPPLY') == '1'
JUBAYER = not SUPPLY and os.getenv('JUBAYER') == '1'
STUDIO = not (SUPPLY or JUBAYER) and os.getenv('STUDIO') == '1'
OUTPUT = ROOT / 'build' / ('supply' if SUPPLY else 'jubayer' if JUBAYER else 'studio' if STUDIO else '')
DURATION = 71 if SUPPLY else 35 if JUBAYER else 70 if STUDIO else 56
SWEEP_DB, TAP_DB, CHIME_DB = -22, -23, -21
MUSIC_DB, DUCK_DB = -19, -9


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
    if start >= len(track) or start + len(sound) <= 0:
        return
    part = sound[max(0, -start):len(track) - start]
    start = max(0, start)
    track[start:start + len(part)] += part


def key(note, decay):
    time = np.arange(int(6 * decay * SR)) / SR
    phase = 2 * np.pi * 440 * 2 ** ((note - 69) / 12) * time
    attack = 1 - np.exp(-time / min(.009, decay / 8))
    body = np.sin(phase) + .23 * np.sin(phase * 2.003) + .08 * np.sin(phase * 3.01)
    return fade(attack * body * np.exp(-time / decay), .05)


def effects(length, peak):
    track = np.zeros(length)
    random = np.random.default_rng(31)

    def cue(at, sound, level):
        add(track, round(at * SR), sound * (peak * amp(level) / np.max(np.abs(sound))))

    sweeps = (2.06, 3.87, 5.51, 13.25, 17.58, 23.1, 28.4, 31.91, 34.1, 42.61, 47.69)
    taps = (5.87, 7.18, 9.05, 11.13, 14.62, 15.08, 15.54, 20.17, 20.95, 21.73, 24.52, 25.32,
            26.1, 26.8, 27.73, 28.71, 29.26, 30.02, 32.98, 45.53, 45.75, 45.97, 48.9, 49.79, 50.63)
    chimes = (17.83, 30.97, 36.69, 51.72, 54.06)
    if STUDIO:
        sweeps = (1.8, 2.79, 3.65, 5.2, 7.02, 9.06, 10.79, 12.82, 14.76, 17.46, 19.24, 21.57, 25.01, 32.34, 34.87,
                  36.52, 41.89, 46.18, 48.43, 51.51, 53.46, 63.23)
        taps = (.07, .55, 1.08, 2.4, 4.05, 6.17, 7.13, 8.07,
                10.36, 13.58, 20.24, 20.45, 20.66, 22.18, 23.34, 26.19, 26.91, 27.8, 28.61,
                29.42, 30.17, 35.07, 35.24, 35.41, 35.58, 35.75, 35.92, 37.65, 38.49, 39.39, 43.16,
                47.52, 50.01, 50.22, 50.43, 63.63, 64.04, 64.45)
        chimes = (7.68, 11.7, 15.12, 24.79, 44.77, 46.72, 56.92, 68.36)
    if JUBAYER:
        sweeps = (2.56, 6.03, 10.59, 13.67, 19.81, 21.85, 23.88, 25.47, 28.28)
        taps = (1.98, 2.81, 3.21, 3.63, 7.76, 12.27, 16.14, 17.01, 19.45, 19.54, 19.61,
                20.35, 20.63, 24.75, 26.68, 27, 27.39)
        chimes = (7.84, 13.55, 27.46, 31.13)
    if SUPPLY:
        sweeps = (2.82, 6.51, 8.4, 12.19, 15.32, 18.73, 22.09, 27.58, 30.6, 33.88, 35.29, 41.98, 44.87,
                  48.22, 52.78, 54.94, 59.5, 64.59)
        taps = (.59, 1.13, 1.66, 2.4, 3.77, 4.24, 4.91, 6.65, 6.81, 6.97, 10.72, 13.31, 13.89,
                16.5, 20.2, 24.21, 26, 28.63, 29.55, 35.56, 36.48, 37.51, 38.93, 39.86, 40.91,
                45.91, 47.08, 56.74, 57.69, 61.4, 62.06, 63.02)
        chimes = (5.39, 34.27, 42.39, 49.74, 67.21)
    for at in sweeps:
        time = np.arange(round(.64 * SR)) / SR
        noise = random.normal(size=len(time))
        air = np.convolve(noise, np.hanning(43), 'same') - .25 * np.convolve(noise, np.hanning(172), 'same')
        envelope = np.sin(np.pi * time / .64) ** 4
        if at < 4:
            envelope *= 1 + .5 * np.cos(2 * np.pi * time * 23)
        cue(at - .32, air * envelope, SWEEP_DB)
        cue(at, key(43, .068), SWEEP_DB - 2)

    for index, at in enumerate(taps):
        cue(at, key((62, 66, 69, 71)[index % 4], .042) + .8 * key(50, .042), TAP_DB)

    for at in chimes:
        cue(at, key(74, .16), CHIME_DB)
        cue(at + .145, key(81, .22), CHIME_DB - 2)
    return track


def percussion(track, start, beat):
    time = np.arange(round(SR * .26)) / SR
    kick = np.sin(2 * np.pi * (61 * time + 1.85 * (1 - np.exp(-time * 43)))) * np.exp(-time * 19)
    noise = np.random.default_rng(19).normal(size=len(time))
    hat = np.diff(noise, prepend=0) * np.exp(-time * 77)
    snap = np.convolve(noise, np.hanning(11), 'same') * np.exp(-time * 35)
    for position in (0, 1, 2, 3):
        sound = .53 * kick if position % 2 == 0 else .072 * snap
        add(track, round((start + position * beat) * SR), fade(sound, .02))
        add(track, round((start + (position + .5) * beat) * SR), .05 * hat)


def development_score(length):
    track = np.zeros(length)
    beat = .55
    harmony = [(35, 54, 57, 61, 62), (31, 50, 54, 57, 59), (38, 52, 54, 57, 61), (33, 52, 56, 59, 61)]
    for bar in range(15):
        start = bar * 4 * beat
        bass, *chord = harmony[bar % 4]
        for index, note in enumerate(chord):
            pad = key(note, 1.36)
            pad *= 1 - np.exp(-np.arange(len(pad)) / (.11 * SR))
            add(track, round((start + index * .048) * SR), pad * .28)
        for position in (0, 1.75, 3):
            add(track, round((start + position * beat) * SR), key(bass, .28) * .53)
        if 1 <= bar < 13:
            percussion(track, start, beat)
        if 2 <= bar < 13:
            for index, position in enumerate((0, .75, 1.5, 2.5, 3.25)):
                tone = key(chord[(bar + index) % 4] + 12, .13)
                for repeat in range(3):
                    add(track, round((start + (position + repeat * .75) * beat) * SR), tone * .17 * .36 ** repeat)
    return fade(track, 2.7)


def score(length):
    if JUBAYER:
        return development_score(length)
    track = np.zeros(length)
    beat = .54 if STUDIO else .57
    chords = [(38, 57, 61, 66), (35, 54, 57, 62), (31, 54, 59, 62), (33, 52, 59, 61)]
    if SUPPLY:
        beat = .49
        chords = [(38, 57, 62, 65), (34, 53, 57, 62), (41, 53, 57, 60), (36, 55, 60, 64)]
    for bar, start in enumerate(np.arange(0, DURATION - 1, beat * 4)):
        bass, *chord = chords[bar % len(chords)]
        for note in chord:
            add(track, round(start * SR), .31 * key(note, .89))
        for position in (0, 2.5):
            add(track, round((start + position * beat) * SR), .61 * key(bass, .32))
        if (STUDIO and start < 56) or (SUPPLY and (start < 9 or 12 <= start < 64)):
            percussion(track, start, beat)
        if 17 < start < 52 or (STUDIO and 6 < start < 63) or (SUPPLY and 52 <= start < 63):
            for index, position in enumerate((.5, 1.5, 3)):
                add(track, round((start + position * beat) * SR), .24 * key(chord[index] + 12, .14))
    return fade(track, 2.2)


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

window = SR // 5
integral = np.cumsum(np.pad(np.abs(voice), (window // 2, window // 2)), dtype=np.float64)
envelope = (integral[window:] - integral[:-window]) / window
duck = amp(DUCK_DB) ** np.clip(envelope / .05, 0, 1)

music = score(length)
music *= amp(MUSIC_DB) * rms(voice[envelope > .05]) / rms(music)
music *= duck

sounds = effects(length, np.abs(voice).max()) * duck
speech = envelope > .05
print(f'Voice over background: {20 * np.log10(rms(voice[speech]) / rms((sounds + music)[speech])):.1f} dB')
dry = voice + sounds
master(dry + music, OUTPUT / 'music.wav')
master(dry, OUTPUT / 'nomusic.wav')
