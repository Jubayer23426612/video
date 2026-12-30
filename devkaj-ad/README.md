# DevKaj motion ad

The ad editor renders a 56-second vertical Bangla video (1080×1920 at 30 fps)
with `./build.sh voice-v2.mp3`. Supply the recording separately. The build needs
Node 18+, npm, curl, FFmpeg, Python 3 with NumPy and Chromium's system libraries.
It fetches Anek Bangla (SIL Open Font License), installs Playwright and Chromium,
then writes `build/devkaj-ad-music.mp4` and `build/devkaj-ad-nomusic.mp4`.
Both use the same illustration, timed captions, voice and synthesized effects.

## Wholesale and distribution

Use `SUPPLY=1 ./build.sh voice.mp3` for the 71-second wholesale film.
The edit follows the phrases in `voice-v4.srt` and speech pauses, with short
Bengali titles instead of a verbatim transcript. `supply/edit.js` controls
the cuts, `supply/graphics.js` draws the parcels, charts and animated routes,
and `supply/ledger.js` draws the fictional order, owner report and website.
The buttons are illustrations. Open `supply.html?t=46.7` after building
or use `SUPPLY=1 NODE_PATH=build/node_modules node render.js 14 43 50`.
The MP4s and stills are in `build/supply/`. `supply/photos.txt` lists Pexels
photo IDs and Wikimedia Commons paths (Motijheel by AshiqJB007 and Bashundhara
City by Wiki_Ruhan, CC0; poultry house by USDA, public domain). The build also
caches Natural Earth's 1:50m outline and Noto Sans Bengali and Barlow Condensed.
Each line of `supply/footage.txt` sets timeline start, exclusive end, Mixkit
Free clip ID and source offset in seconds. `supply/prepare.py` extracts the
inserts at 30 fps. Rebuild before previewing after asset or timing changes.
The renderer awaits `window.seek(seconds)` to decode the right frame. `frame.js`
provides canvas and image-loading helpers shared with the Jubayer film.

## Custom software and websites

Run `JUBAYER=1 ./build.sh DevKaj-Jubayer.mp3` to render the 35-second spot in
`build/jubayer/`. Open `jubayer.html?t=13.5` after building to preview the
website reveal. The independent `jubayer/film.js` canvas uses Hind Siliguri,
Noto Serif Bengali and Space Grotesk from Google Fonts, and the Unsplash
photos listed in `jubayer/photos.txt`. The build caches these in `build/`.
`jubayer/screens.js` depicts a fictional interior studio's review app,
schedule, responsive website and booking flow. `jubayer/story.js` stages
them against the supplied SRT with condensed Bengali titles, not verbatim
subtitles. The buttons and pointer are rendered artwork, not live controls.

## Video production showcase

For the separate 70-second studio spot use `STUDIO=1 ./build.sh "voice (1).mp3"`.
Both MP4s go in `build/studio/`, separate from the software ad. Preview one
frame with `studio.html?t=19.8` or prefix the stills command with `STUDIO=1`.
In `studio/`, `objects.js` draws the sample products, `campaign.js` composes
their promos and `edit.js` illustrates the production process and WhatsApp CTA.
`player.js` holds the scene cuts, transitions and short phrases from the SRT.
The ads share drawing helpers, brand assets, the renderer and audio mixer.

After building, open `ad.html?t=28` or run
`NODE_PATH=build/node_modules node render.js 0 12.5 28 41` for stills in `build/stills`.
The page previews one frame, not audio playback. Reload after edits.

## Editing

- `player.js` exposes `window.ready` and `seek(seconds)` for `render.js`. The
  scene list controls the transition starts; motion must depend only on time.
- `drawing.js` supplies the shared canvas primitives, colors and brand assets.
  `office.js` draws the executive and skyline. `product.js` animates the sample
  dashboard, automation steps, connected branches and devices.
- `scenes.js` stages those elements and draws the CTA from `phoneNumber`.
  Update `captions.js` and the recording when changing the number.
- `audio.py` generates the score, sweeps, taps and chimes. Set levels with
  `MUSIC_DB`, `SWEEP_DB`, `TAP_DB` and `CHIME_DB`; `DUCK_DB` attenuates them
  under speech. After retiming scenes adjust `effects()` and the caption cues.
  For a different runtime update `duration` in `render.js` and `DURATION` in `audio.py`.
