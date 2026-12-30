# DevKaj feed ad

Run from a fresh output directory with Python 3.11, Pillow with RAQM, NumPy and FFmpeg (libx264 + AAC). Supply the original Bengali MP3 and UTF-8 SRT; the scenes and music are timed to this 69.5-second narration.

```sh
python3 -m pip install Pillow numpy
curl -fLsS https://devkaj.com/apple-touch-icon.png -o mark.png
curl -fLsS 'https://raw.githubusercontent.com/google/fonts/main/ofl/balooda2/BalooDa2%5Bwght%5D.ttf' -o font.ttf
python3 /path/to/ad.py voice.mp3 voice-v4.srt
```

The renderer replaces `DevKaj.mp4`, `scenes.jpg` and `music.wav` in the working directory. The illustrated app screens use example data, not live software captures.
