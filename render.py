"""Render DevKaj's narrated Bengali spot for a portrait social feed.

The command-line entry point takes the 54.4 second voiceover, Noto Sans
Bengali variable font and output MP4. captions() builds the timed display
phrases for frame(), which is also used for layout proofs.
"""

import argparse
import re
import subprocess
import tempfile
import wave
from itertools import pairwise
from math import sin, pi
from pathlib import Path

import numpy as np
import skia

import artwork as art


FPS = 30
LENGTH = 54.4
RATE = 48000
SCENES = [
    (0, art.papers, 'এক রোগী,', 'তিন জায়গায় তথ্য!'),
    (5.25, lambda time: art.operator(time, False), 'রোগী বাড়লেই', 'ভুল আর দেরি!'),
    (8.34, art.screen, 'আপনার নিয়মে', 'আপনার সফটওয়্যার'),
    (12.75, art.features, 'চারটি কাজ', 'এক জায়গায়'),
    (18.25, art.report, 'দিনের হিসাব', 'এক ক্লিকেই'),
    (23.84, art.hosting, 'নিজের ডোমেইন', 'নিজের হোস্টিং'),
    (28.91, art.ownership, 'সবকিছুর নিয়ন্ত্রণ', 'আপনার হাতে'),
    (32.97, lambda time: art.operator(time, True), 'আমরা থাকব', 'আপনার পাশে'),
    (39.51, art.facility, 'সেবার ধরন আলাদা,', 'সমাধানও আলাদা'),
    (43.20, art.services, 'আপনার জন্য', 'কাস্টম সফটওয়্যার'),
    (48.73, art.contact, 'সফটওয়্যার লাগবে?', 'মেসেজ করুন'),
]


def _seconds(timestamp):
    hours, minutes, seconds, millis = map(int, re.split('[:,]', timestamp))
    return 3600*hours + 60*minutes + seconds + millis/1000


def captions():
    """Keep SRT boundaries, dividing long cues at word breaks within their own duration."""
    source = Path(__file__).with_name('DevKaj.srt').read_text(encoding='utf-8-sig')
    breaks = {6: (3,), 15: (4,), 27: (3,), 29: (3, 6)}
    spellings = {'custom':'কাস্টম','software':'সফটওয়্যার','system':'সিস্টেম',
                 'domain':'ডোমেইন','hosting-এ':'হোস্টিংয়ে','hosting':'হোস্টিং',
                 'data':'ডেটা','develop':'ডেভেলপ','website':'ওয়েবসাইট','automation':'অটোমেশন'}
    words = re.compile('|'.join(spellings), re.I)
    lines = {}
    for block in re.split(r'\n\s*\n', source.strip()):
        number, timing, content = block.split('\n', 2)
        start, end = map(_seconds, timing.split('-->'))
        tokens = words.sub(lambda match: spellings[match[0].lower()], content).split()
        offsets = (0, *breaks.get(int(number), ()), len(tokens))
        for left, right in pairwise(offsets):
            if end <= start or left >= right:
                raise ValueError(f'Invalid timing or word break in cue {number}')
            onset = start + (end-start)*left/len(tokens)
            lines[onset] = ' '.join(tokens[left:right])
        lines[end] = ''
    return sorted(lines.items())


def frame(surface, time, font, subtitles):
    target = surface.getCanvas()
    target.resetMatrix()
    target.scale(surface.width()/720, surface.height()/1280)
    art.begin(target,font)
    index = max(number for number,scene in enumerate(SCENES) if time>=scene[0])
    start,draw,first,second = SCENES[index]
    local = time-start
    dark = index in (2,4,6,9,10)
    warm = index<2
    art.backdrop(time,dark,warm)
    primary = art.WHITE if dark else art.INK
    accent = art.MINT if dark else art.RED if warm else art.SEA
    heading_time = local
    if index==7 and local>=3.78:
        first, second, heading_time = 'নির্ভরশীল হতে', 'হবে না',local-3.78
    if index==9 and local>=2.64:
        first, second, heading_time = 'ওয়েবসাইট ও', 'অটোমেশন',local-2.64
    if index==10 and local>=2.55:
        first, second, heading_time = 'হোয়াটসঅ্যাপে', 'মেসেজ করুন',local-2.55
    arrive = art.ease(heading_time,0,.37)
    art.text(first,360,225+13*(1-arrive),56,primary,780,595)
    art.text(second,360,314+21*(1-arrive),66,accent,880,605)
    progress = art.ease(local,0,.52)
    scale = .93+.07*progress+.013*sin(time*2.1)
    if index==0:
        scale *= .93
    if index in (5,6):
        scale *= 1.06
    with art.pose(360,658+6*sin(2.4*time)+25*(1-progress),scale):
        draw(local)
    if index==4:
        art.text('নমুনা হিসাব',360,942,21,art.ICE,600)
    cue_start, label = next((cue for cue in reversed(subtitles) if cue[0]<=time), (0, ''))
    level = 1043+9*(1-art.ease(time,cue_start,.2))
    lines = [label] if label else []
    if len(label)>28 and ' ' in label:
        spaces = [pos for pos,char in enumerate(label) if char==' ']
        split = min(spaces,key=lambda pos: abs(pos-len(label)/2))
        lines = [label[:split],label[split+1:]]
    for number, line in enumerate(lines):
        art.text(line,360,level+(number-(len(lines)-1)*.5)*56,38,primary,650,598)
    if index==10 and local>2.55:
        art.box(240,1120,240,6,3,art.MINT)
    else:
        art.box(330,1120,60,6,3,accent)
    for cut,*_ in SCENES[1:]:
        if abs(time-cut)<.18:
            center = 360+(time-cut)*5500
            with art.pose(center,640,1,9):
                art.box(-463,-770,926,1540,0,art.AQUA)
                art.box(-416,-770,806,1540,0,art.MINT)
            break


def score(destination):
    """A quiet, original electric-piano bed with light percussion and cue chimes."""
    samples = round(RATE*LENGTH)
    audio = np.zeros((samples,2))
    rng = np.random.default_rng(327)

    def add(start,signal,pan=0):
        offset = round(start*RATE)
        part = signal[:max(0,samples-offset)]
        audio[offset:offset+len(part)] += part[:,None]*np.array([1-pan,1+pan])

    def tone(start,pitch,decay,gain,pan=0):
        seconds = np.arange(round(decay*5*RATE))/RATE
        phase = seconds*2*pi*440*2**((pitch-69)/12)
        body = np.sin(phase+.33*np.sin(phase*2)*np.exp(-8*seconds))+.12*np.sin(phase*2.003)
        envelope = np.exp(-seconds/decay)*(1-np.exp(-seconds*87))
        add(start,body*envelope*gain,pan)

    beat = .535
    chords = [(38,54,57,61,64),(45,52,57,61,64),(40,52,56,59,66),(42,54,57,61,64)]
    for bar in range(25):
        start = bar*4*beat
        bass,*notes = chords[bar%4]
        tone(start,bass,.74,.054)
        tone(start+beat*2.5,bass+12,.31,.023)
        for number,note in enumerate(notes):
            tone(start+.032*number,note,.79,.021,(number-1.5)*.21)
        if bar%2==0:
            for number,position in enumerate([1.5,2,3.5]):
                tone(start+position*beat,notes[(number+bar)%4]+12,.21,.018,.24)
        if bar>=4:
            for count in [0,2]:
                seconds = np.arange(int(.35*RATE))/RATE
                add(start+count*beat,.075*np.sin(2*pi*(58*seconds+1.3*(1-np.exp(-33*seconds))))*np.exp(-15*seconds))
            for count in [1,3,3.5]:
                seconds = np.arange(int(.13*RATE))/RATE
                noise = np.diff(rng.normal(size=len(seconds)+1))
                add(start+count*beat,noise*.005*np.exp(-43*seconds),-.27)
    for start in [8.45,12.93,22.22,29,35.09,43.23,50.45]:
        tone(start,76,.23,.034)
        tone(start+.125,81,.3,.028)
    for index,pitch in enumerate((45,52,57,61,64,69)):
        tone(53.46+index*.045,pitch,.52,.03)
    audio[-RATE//2:] *= np.linspace(1,0,RATE//2)[:,None]
    with wave.open(str(destination),'wb') as output:
        output.setparams((2,2,RATE,0,'NONE',''))
        output.writeframes((audio*32767).clip(-32768,32767).astype('<i2').tobytes())


def render(voice,font,output):
    subtitles = captions()
    surface = skia.Surface(1080,1920)
    with tempfile.TemporaryDirectory(dir=output.parent) as folder:
        music = Path(folder)/'score.wav'
        score(music)
        args = ['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pixel_format','bgra',
                '-video_size','1080x1920','-framerate',str(FPS),'-i','-',
                '-i',voice,'-i',str(music),'-filter_complex',
                '[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=0.88[voice];'
                '[voice][2:a]amix=inputs=2:normalize=0,alimiter=limit=0.90:level=false:latency=true[mix]',
                '-map','0:v','-map','[mix]','-c:v','libx264','-preset','veryfast','-crf','17',
                '-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709',
                '-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k',
                '-movflags','+faststart','-t',str(LENGTH),str(output)]
        with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
            for number in range(round(FPS*LENGTH)):
                frame(surface,number/FPS,font,subtitles)
                encoder.stdin.write(surface.makeImageSnapshot().tobytes())
            encoder.stdin.close()
            if encoder.wait():
                raise RuntimeError('FFmpeg failed')


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('voice')
    parser.add_argument('font')
    parser.add_argument('output', type=Path)
    options = parser.parse_args()
    render(options.voice,options.font,options.output)
