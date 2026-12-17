# Snowed In

A fogged-up winter window for your camera. Wipe the glass with your hand, breathe on it to fog it up again, write in the condensation with one finger, and slowly get snowed in the longer you sit.

**Live:** https://snowed-in-xi.vercel.app — wipe the glass on the landing page, or try it with your camera.

Runs as a Chrome extension for **Google Meet**: every camera frame goes through the effect before Meet sees it, so Meet still thinks it is your normal camera. No OBS, no virtual camera.

## Install (Chrome, unpacked)

1. Download this repo (Code → Download ZIP) and unzip it. MediaPipe's hand and face models are already in `meet-extension/models/`; if they are ever missing, run `meet-extension/Download models.command` (macOS).
2. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `meet-extension` folder.
3. Pin **Snowed In** from the puzzle-piece menu.
4. Open Google Meet as usual (reload the tab if it was already open).

## Gestures

| Do this | The glass does this |
| --- | --- |
| Open hand, moving | Wipes the fog (and pushes the snow pile down) |
| One index finger | Writes in the fog |
| Pucker your lips and blow | Breath fogs the glass; old writing reappears |
| Shake your head | Snow on the glass slides off, a gust outside |
| Leave your seat | You get snowed in within a few minutes |

The popup has: effect on/off, snow pile on/off, freeze interactions, clear the glass.

Your outgoing video is not mirrored (Meet only mirrors your self-view), so anything you write reads backwards to others — like writing on a real window seen from outside.

## Layout

- `meet-extension/` — the extension (load this folder in Chrome)
  - `inject.js` overrides `getUserMedia` on meet.google.com and pipes frames through `MediaStreamTrackProcessor → effect → MediaStreamTrackGenerator`
  - `mp-loader.js` preloads MediaPipe's wasm loader, because Meet's Trusted Types policy blocks MediaPipe from injecting its own `<script>`
  - `effect.js` is the bundled engine (built from `src/`)
- `src/effect-src.js` — engine source (three.js + MediaPipe Tasks Vision). See `src/BUILD.md`.
- `snow-buried.html` — standalone web version (needs localhost for the camera)
- `snow-buried-toolbar.html` — experimental version with a settings toolbar
- `snow-glass-meet.html` — camera-free background for OBS
- `brief.md` — project notes (Vietnamese)

## Build

```
cd src
npm i three@0.170.0 @mediapipe/tasks-vision@0.10.14 esbuild
npx esbuild effect-src.js --bundle --format=esm --minify --target=chrome110 --outfile=../meet-extension/effect.js
```

Uses [three.js](https://threejs.org) (MIT) and [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe) (Apache 2.0).
