# DevKaj feed ad

Run from a fresh output directory with Python 3.11, Pillow with RAQM, NumPy and FFmpeg (libx264 + AAC). Supply the original Bengali MP3 and UTF-8 SRT; the scenes and music are timed to this 69.5-second narration.

```sh
python3 -m pip install Pillow numpy
curl -fLsS https://devkaj.com/apple-touch-icon.png -o mark.png
curl -fLsS 'https://raw.githubusercontent.com/google/fonts/main/ofl/balooda2/BalooDa2%5Bwght%5D.ttf' -o font.ttf
mkdir -p clips
for id in 1436 1730 4705 29996 41644 42137; do
  curl -fLsS "https://assets.mixkit.co/videos/$id/$id-1080.mp4" -o "clips/$id.mp4"
done
for id in 4281401 4281402 4281403 4281404 4292578 4292580 4292581 4292582 5100049 6169083 6169084 6169085 6169088 6169090 6169091 6169093 6169094 6169095 6169096 6169099; do
  variant=1920_1080_25fps
  if [ "$id" = 5100049 ]; then variant=1920_1080_30fps; fi
  case "$id" in 6169085|6169099) variant=1080_1920_25fps ;; esac
  curl -fLsS "https://videos.pexels.com/video-files/$id/$id-hd_$variant.mp4" -o "clips/$id.mp4"
done
for id in 264537 264636 375897 590022 669615 1005638 4481326 4483775 5082579 6476589; do
  curl -fLsS "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "clips/$id.jpeg"
done
python3 /path/to/ad.py voice.mp3 voice-v4.srt
```

The renderer replaces `DevKaj-Distributor.mp4`, the silent synchronized edit `Distributor-Background.mp4`, `distributor.jpg` and `music.wav`. The store, warehouse and software shots are illustrative stock, not verified local businesses or DevKaj screens. See the [Mixkit Free License](https://mixkit.co/license/#videoFree) and [Pexels license](https://www.pexels.com/license/) for reuse details.
