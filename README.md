# DevKaj portrait video

Render the Bengali ad with the 54.4-second mono `DevKaj.mp3` from the voiceover handoff. Download the Noto Sans Bengali variable font from Google Fonts (`NotoSansBengali[wdth,wght].ttf`) and save it locally as `bn.ttf`. The audio, font, and finished video stay outside Git.

Use Python 3.11+, FFmpeg with libx264 and AAC, and libEGL on Linux. From this directory:

```sh
python3 -m venv ../devkaj-env
../devkaj-env/bin/pip install numpy==2.4.6 Pillow==13.0.0 skia-python==144.1
../devkaj-env/bin/python -B render.py ../DevKaj.mp3 ../bn.ttf ../DevKaj.mp4
```

`render.py` times 11 scenes to the narration, reads caption timing and text from `DevKaj.srt`, synthesizes the backing track, and streams frames to FFmpeg. Long captions split at word boundaries within their SRT intervals, with time allocated by word count. `artwork.py` draws the illustrations, including a fictional sample report. The output is a 1080×1920, 30 fps H.264 MP4 with stereo audio. The render overwrites the destination file.
