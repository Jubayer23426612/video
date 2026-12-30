# DevKaj feed ad

Run from a fresh output directory with Python 3.11, Pillow with RAQM, NumPy and FFmpeg (libx264 + AAC). Supply the original Bengali MP3 and UTF-8 SRT; the scenes and music are timed to this 69.5-second narration.

```sh
python3 -m pip install Pillow numpy
curl -fLsS https://devkaj.com/apple-touch-icon.png -o mark.png
curl -fLsS 'https://raw.githubusercontent.com/google/fonts/main/ofl/balooda2/BalooDa2%5Bwght%5D.ttf' -o font.ttf
mkdir -p clips
for id in 983 991 992 993 1436 1730 4705 4805 29996 31998 41644 42137; do
  curl -fLsS "https://assets.mixkit.co/videos/$id/$id-1080.mp4" -o "clips/$id.mp4"
done
for id in 4281405 4292579 5100049 6169087 6170059; do
  variant=1920_1080_25fps
  if [ "$id" = 5100049 ]; then variant=1920_1080_30fps; fi
  if [ "$id" = 6169087 ]; then variant=1080_1920_25fps; fi
  curl -fLsS "https://videos.pexels.com/video-files/$id/$id-hd_$variant.mp4" -o "clips/$id.mp4"
done
for id in 264636 590022 669615 3183150 3184292 3184465 4386321 4386339 5082579 6476589; do
  curl -fLsS "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "clips/$id.jpeg"
done
python3 /path/to/ad.py voice.mp3 voice-v4.srt
```

The renderer replaces `DevKaj-Live.mp4`, `live.jpg` and `music.wav` in the working directory. The footage is representative stock, not actual customers or DevKaj software. Check the [Mixkit Free License](https://mixkit.co/license/#videoFree) and [Pexels license](https://www.pexels.com/license/) before reuse.
