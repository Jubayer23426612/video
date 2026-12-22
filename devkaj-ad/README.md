# devkaj-ad

A 53.5-second vertical (1080×1920, 30 fps) Bangla video ad for
[DevKaj](https://devkaj.com/), built from code. Whoever runs DevKaj's ads uses it
to render the YouTube, Facebook and TikTok upload, and to re-cut it when the
script, footage or phone number changes.

## Build

```sh
./build.sh voice.mp3
```

Needs ffmpeg, Node 18+, Python 3 with numpy, and Chromium's system libraries. The
script downloads the stock clips and the Anek Bangla font, renders every frame and
mixes the sound. It writes two files to `build/`:

- `devkaj-ad-music.mp4`: voiceover, sound effects and music.
- `devkaj-ad-nomusic.mp4`: the same without the music bed.

The voiceover is not in the repository.

## Preview

After one build, open `ad.html?t=12.5` to see that second, or render stills:

```sh
NODE_PATH=build/node_modules node render.js 0 12.5 40.9   # into build/stills/
```

## Files

| File | Holds | Key names |
| --- | --- | --- |
| `captions.js` | Spoken words and their times | `CUES`, `chunks` |
| `scenes.js` | Storyboard: clips, scenes, transitions | `CLIPS`, `SCENES`, `DURATION` |
| `player.js` | Draws any instant of the ad | `seek(t)`, `animate`, `transitions`, `caption` |
| `ad.html`, `ad.css` | Page and styling | |
| `render.js` | Cuts clips into frames, screenshots the page | `extract`, `shoot` |
| `audio.py` | Voice processing, synthesized effects and music, loudness | `effects`, `music`, `master` |
| `logo.svg`, `mark.svg` | DevKaj logo and mark | |

`seek(t)` sets every style from `t` alone, with no timers or CSS animations, so
frames can be rendered in any order. Keep new motion the same way.

## Changing the ad

- **Footage:** edit `CLIPS` (Mixkit video id, start second, focus, shape), then
  delete `build/frames.js` before rendering stills.
- **On-screen text or layout:** edit the scene in `SCENES`.
- **New voiceover:** retime `CUES`, then each scene's `from` and `data-*` times.
  Some times live outside the storyboard: the flashes, logo bug and caption
  cut-off in `player.js`, and the effect and music cues in `audio.py`.

## Licences

Stock footage is from [Mixkit](https://mixkit.co/license/) under its free stock
video licence. Music and effects are synthesized by `audio.py`. Anek Bangla is
under the SIL Open Font License. Dashboard figures and names are sample data.
