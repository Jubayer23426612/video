# DevKaj motion ad

The ad editor renders a 56-second vertical Bangla video (1080×1920 at 30 fps)
with `./build.sh voice-v2.mp3`. Supply the recording separately. The build needs
Node 18+, npm, curl, FFmpeg, Python 3 with NumPy and Chromium's system libraries.
It fetches Anek Bangla (SIL Open Font License), installs Playwright and Chromium,
then writes `build/devkaj-ad-music.mp4` and `build/devkaj-ad-nomusic.mp4`.
Both use the same illustration, timed captions, voice and synthesized effects.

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
  For a different runtime update `DURATION` in both `render.js` and `audio.py`.
