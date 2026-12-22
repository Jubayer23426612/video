#!/usr/bin/env bash
# Builds the ad end to end into build/. Usage: ./build.sh voice.mp3
# Needs ffmpeg, Node 18+, Python 3 with numpy, and Chromium's system libraries.
set -euo pipefail
voice=$(realpath "$1")
cd "$(dirname "$0")"
mkdir -p build/footage build/fonts build/audio

# Cache a download only once it has arrived whole: fetch file url
fetch() { [ -s "$1" ] || { curl -fsSL -o "$1.part" "$2" && mv "$1.part" "$1"; }; }

# Newer Mixkit uploads live at another path.
fetch build/footage/99896.mp4 https://assets.mixkit.co/active_storage/video_items/99896/1717188032/99896-video-1080.mp4
for id in $(node -p 'Object.values(require("./scenes").CLIPS).map(c => c[0]).join(" ")'); do
  file=build/footage/$id.mp4 url=https://assets.mixkit.co/videos/$id/$id
  fetch "$file" "$url-1080.mp4" 2>/dev/null || fetch "$file" "$url-720.mp4"
done
fetch build/fonts/AnekBangla.ttf \
  'https://raw.githubusercontent.com/google/fonts/main/ofl/anekbangla/AnekBangla%5Bwdth%2Cwght%5D.ttf'
sfx=https://assets.mixkit.co/active_storage/sfx
fetch build/audio/whoosh.mp3 $sfx/166/166-preview.mp3
fetch build/audio/impact.mp3 $sfx/1143/1143-preview.mp3
fetch build/audio/pop.mp3 $sfx/2358/2358-preview.mp3
fetch build/audio/message.mp3 $sfx/2354/2354-preview.mp3
fetch build/audio/music.mp3 https://assets.mixkit.co/music/1167/1167.mp3  # "Close Up", Michael Ramir C.

export NODE_PATH=${NODE_PATH:-$PWD/build/node_modules}
node -e 'require("playwright")' 2>/dev/null || npm install --prefix build --no-audit --no-fund playwright@1.49
# Run even when the package is there, since an earlier browser download may have failed.
# Use that package's own CLI so the browser matches its version.
node "$(node -p 'require.resolve("playwright/package.json").replace("package.json", "cli.js")')" install chromium

node render.js
python3 audio.py "$voice"
for mix in music nomusic; do
  ffmpeg -y -v error -framerate 30 -i build/shots/%05d.jpg -i "build/$mix.wav" \
    -vf scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -preset slow -crf 19 \
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:a aac -b:a 192k -ac 2 -movflags +faststart "build/devkaj-ad-$mix.mp4"
done
