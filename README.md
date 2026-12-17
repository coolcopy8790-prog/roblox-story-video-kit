# Roblox Story Video Kit

This kit makes Roblox-style 3D story videos (blocky characters, labels, speech bubbles, soft music) from a voice-over and its script. The output is one MP4 at 1080p, 24 fps.

## Naye chat mein kaise use karein (Roman Urdu)
1. Naya Claude Code chat kholein aur yeh repository (`roblox-story-video-kit`) us session mein add karein.
2. Pehle message mein likhein: **"Is repo ki CLAUDE.md ke mutabiq meri Roblox story video banao."**
3. Phir apna voice over (MP3) aur script bhej dein.
4. Claude poori video (10–11 min) bana ke ek hi MP4 bhej dega. Beech mein sawal nahi poochega.

## How it works
- `engine/` is the three.js engine: sets, characters, poses, overlays and countdown timers. It is rendered in headless Chromium by `tools/render.mjs`.
- `tools/` holds the pipeline: cut the pauses, transcribe, cut lines, plan the sections, still sheets, parallel render, final join, and one global mix at -14 LUFS.
- `example/countdown/` holds the shot files of a finished 10:56 video. Copy that format.
- `CLAUDE.md` holds the step-by-step instructions and all of the user's video rules.

Setup on a fresh machine: `tools/install.sh`. This needs Node, Playwright with Chromium, ffmpeg and Python 3.
