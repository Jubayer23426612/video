#!/usr/bin/env bash
# Builds the ad end to end into build/. Usage: ./build.sh voice.mp3
# Needs ffmpeg, Node 18+, Python 3 with numpy, and Chromium's system libraries.
set -euo pipefail
voice=$(realpath "$1")
cd "$(dirname "$0")"
mkdir -p build/fonts

# Cache a download only once it has arrived whole: fetch file url
fetch() { [ -s "$1" ] || { curl -fsSL -o "$1.part" "$2" && mv "$1.part" "$1"; }; }

fonts=https://raw.githubusercontent.com/google/fonts/main/ofl
if [[ ${SUPPLY:-0} = 1 ]]; then
  mkdir -p build/supply/{photos,footage}
  fetch build/fonts/bengali.ttf "$fonts/notosansbengali/NotoSansBengali%5Bwdth,wght%5D.ttf"
  fetch build/fonts/condensed.ttf "$fonts/barlowcondensed/BarlowCondensed-Bold.ttf"
  while read -r name photo; do
    if [[ $photo == */* ]]; then
      url="https://upload.wikimedia.org/wikipedia/commons/$photo"
    else
      url="https://images.pexels.com/photos/$photo/pexels-photo-$photo.jpeg?auto=compress&cs=tinysrgb&w=1800"
    fi
    fetch "build/supply/photos/$name.jpg" "$url"
  done < supply/photos.txt
  for clip in $(cut -d ' ' -f 3 supply/footage.txt | sort -u); do
    fetch "build/supply/footage/$clip.mp4" "https://assets.mixkit.co/videos/$clip/$clip-720.mp4"
  done
  fetch build/supply/countries.json 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson'
  python3 supply/prepare.py
elif [[ ${JUBAYER:-0} = 1 ]]; then
  mkdir -p build/jubayer/photos
  fetch build/fonts/hind.ttf "$fonts/hindsiliguri/HindSiliguri-SemiBold.ttf"
  fetch build/fonts/space.ttf "$fonts/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf"
  fetch build/fonts/serif.ttf "$fonts/notoserifbengali/NotoSerifBengali%5Bwdth,wght%5D.ttf"
  while read -r name photo; do
    fetch "build/jubayer/photos/$name.jpg" "https://images.unsplash.com/photo-$photo?w=1600&q=85"
  done < jubayer/photos.txt
else
  fetch build/fonts/AnekBangla.ttf \
    'https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/AnekBangla%5Bwdth%2Cwght%5D.ttf'
fi

export NODE_PATH=${NODE_PATH:-$PWD/build/node_modules}
node -e 'require("playwright")' 2>/dev/null || npm install --prefix build --no-audit --no-fund playwright@1.49
# Run even when the package is there, since an earlier browser download may have failed.
# Use that package's own CLI so the browser matches its version.
node "$(node -p 'require.resolve("playwright/package.json").replace("package.json", "cli.js")')" install chromium

output=build
if [[ ${STUDIO:-0} = 1 ]]; then output=build/studio; fi
if [[ ${JUBAYER:-0} = 1 ]]; then output=build/jubayer; fi
if [[ ${SUPPLY:-0} = 1 ]]; then output=build/supply; fi
node render.js
python3 audio.py "$voice"
ffmpeg -y -v error -framerate 30 -i "$output/shots/%05d.jpg" \
  -vf scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -preset medium -crf 16 \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 "$output/picture.mp4"
for mix in music nomusic; do
  ffmpeg -y -v error -i "$output/picture.mp4" -i "$output/$mix.wav" -c:v copy \
    -c:a aac -b:a 192k -ac 2 -movflags +faststart "$output/devkaj-ad-$mix.mp4"
done
