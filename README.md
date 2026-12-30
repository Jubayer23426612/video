# DevKaj feed ad

Run from a fresh output directory with Python 3.11, Pillow with RAQM, NumPy and FFmpeg (libx264 + AAC). Supply the original Bengali MP3 and UTF-8 SRT; the scenes and music are timed to this 69.5-second narration.

```sh
python3 -m pip install Pillow numpy
curl -fLsS https://devkaj.com/apple-touch-icon.png -o mark.png
curl -fLsS 'https://raw.githubusercontent.com/google/fonts/main/ofl/balooda2/BalooDa2%5Bwght%5D.ttf' -o font.ttf
mkdir -p clips
commons=https://upload.wikimedia.org/wikipedia/commons
curl -fLsS "$commons/d/df/Traditional_floating_fruits_market.webm" -o clips/fruits.webm
curl -fLsS "$commons/d/df/Street_market%2C_Jurain%2C_Dhaka.webm" -o clips/jurain.webm
curl -fLsS "$commons/0/01/New_money_market_in_Dhaka_on_the_occasion_of_Eid_in_Ramadan_%283%29.webm" -o clips/taka.webm
curl -fLsS "$commons/3/3e/New_money_market_in_Dhaka_on_the_occasion_of_Eid_in_Ramadan_%288%29.webm" -o clips/notes.webm
for id in 991 993 1436 1730 4805 29996 31998 41644 42137; do
  curl -fLsS "https://assets.mixkit.co/videos/$id/$id-1080.mp4" -o "clips/$id.mp4"
done
for id in 4292579 5100049 6169087; do
  variant=1920_1080_25fps
  if [ "$id" = 5100049 ]; then variant=1920_1080_30fps; fi
  if [ "$id" = 6169087 ]; then variant=1080_1920_25fps; fi
  curl -fLsS "https://videos.pexels.com/video-files/$id/$id-hd_$variant.mp4" -o "clips/$id.mp4"
done
for id in 590022 669615 3183150 3184292 3184465 5082579 6476589; do
  curl -fLsS "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600" -o "clips/$id.jpeg"
done
python3 /path/to/ad.py voice.mp3 voice-v4.srt
```

The renderer replaces `DevKaj-BD.mp4`, `bangladesh.jpg` and `music.wav`. Keep `credits.txt` beside the script; it is embedded in the MP4 and should accompany the post. The marketplace footage includes Jurain, Gulistan and Rangamati. The warehouse and software shots are illustrative stock, not verified local businesses or DevKaj screens. See `credits.txt`, the [Mixkit Free License](https://mixkit.co/license/#videoFree) and [Pexels license](https://www.pexels.com/license/) for reuse details.
