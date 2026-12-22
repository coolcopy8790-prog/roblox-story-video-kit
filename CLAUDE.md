# Roblox Story Video Kit — instructions for Claude

The user makes Roblox-style story videos for YouTube. In a chat they send a voice-over MP3 and its script. You make the finished video **without asking questions in between** and send **one complete MP4**. Reply to the user in **Roman Urdu**.

## The user's rules (from many earlier videos)
- **Format:** 1920x1080, 24 fps, MP4, 10–11 minutes in total.
- **Length:**
  - Never speed up the voice.
  - First cut the pauses. If the result is still over about 11:00, drop low-value side lines (extra jokes, extra description) and end on a cliffhanger.
  - Tell the user briefly which lines you cut.
- **Delivery:** one complete video, not parts. Do not stop to ask "next?".
- **Animation:**
  - In almost every shot, characters act out the verb of the sentence (walk, run, point, laugh, cover face, sit, hold the item). Talking characters move their mouths (`talk`).
  - Whatever the voice names (person, object, number, place, time) appears at that exact word:
    - a yellow pop-in label `L(...)`,
    - and the object itself in a hand `items: { x: { k: [[0, hand('who','R')]] } }` when possible.
  - Quoted speech goes in a speech bubble `B(who, text, t0, t1)`.
- **Movement (added 2026-12-18):** characters must move noticeably more.
  - Every shot needs at least two pose changes, or a `move` (walk in, turn toward the speaker, lean closer, stand up or sit down).
  - Avoid static talking shots.
  - Seated characters keep `sit*` poses only: a standing pose on a seated character makes them stand.
- **Audio:**
  - Soft background music (already in `tools/mix.py`), ducked under the voice, -14 LUFS.
  - **Very few SFX**, only for real on-screen actions. Never use whoosh or swish.
- **Ending:** a short "TO BE CONTINUED..." card (the last section automatically gets +3 s).
- **Camera:**
  - 3/4 view, characters facing the camera (`ry 0` faces +z, toward a camera at +z), never blocked by walls, trees or other characters.
  - Keep the camera back: characters about 4–5 units tall, camera about 7–9 units away, fov 38–46.

## Pipeline (all commands from the kit root; PROJECT is a new folder per story, e.g. `projects/<name>`)
1. **One-time setup:** `tools/install.sh` (npm: three + fonts; pip: numpy scipy pillow pocketsphinx). This needs Playwright + Chromium and ffmpeg.
2. **Prepare the voice:** `tools/prep.sh projects/NAME /path/voice.mp3`
   - It cuts the pauses into `a/full_clean.wav` + `a/segments.json`, and writes a rough transcript (pocketsphinx) to `a/asr_all.txt`, one segment per line.
   - The transcript is rough. Match each segment to the user's script yourself.
3. **Cut lines** (only if the video is too long; `""` keeps everything): `python3 tools/cut_lines.py projects/NAME "12,13,40"`
   - Writes `a/asr_cut.txt` with the NEW numbering; the old number is in brackets.
   - Shots always use the new numbering.
4. **Plan the sections** (about 1 min each): `python3 tools/plan.py projects/NAME`. Then for every line: `python3 tools/section.py projects/NAME N A B`.
5. **Build the sets and cast for the story:**
   - Edit `projects/NAME/web0/sets.js`: append a new section with `Object.assign(CAST, {...})` and set builders. Copy the CAMPUS section at the end of `sets.js` as the template; it also shows how to reuse old sets such as buildCafe, buildClass, mafLib, mafGym, buildRoom, buildBath and mafStairs.
   - Then in `web0/main.js` set `const BUILD = SB.YOUR_BUILD_MAP;` (the engine currently points at `SB.RING_BUILD`; `SB.WREN_BUILD` is the Wren video's map; `SB.WHISPER_BUILD` is the Whisper video's map; `SB.LIFT_BUILD` is the Elevator video's map; `SB.FREEZE_BUILD` is the Freeze video's map; `SB.CAMPUS_BUILD` is the Countdown video's map).
6. **Write the shots:** write `projects/NAME/pN/web/shots.js` for every section.
   - Copy the format from `example/countdown/shots_pN.js` (a full finished 10:56 video).
   - `T(i, f)` is a time inside segment i, and `E(i)` is its end.
   - Use one shot per sentence or two. `DUR = PDUR`.
7. **Check every section visually:** `tools/stills.sh projects/NAME N`, then LOOK at `pN/out/s.jpg`.
   - Fix blocked or too-close cameras, hidden faces and overlapping labels.
   - Re-check until it is good.
8. **Render:** `for N in 1..K: tools/render_section.sh projects/NAME N`.
   - Each section runs 4 parallel chunks, about 4 min per section on 4 CPUs, about 45 min for 11 sections.
   - Run it in the background and wait.
9. **Final:** `tools/final.sh projects/NAME "Title - Roblox Story"`.
   - It joins all sections frame-exactly, makes one global mix (voice + soft music + SFX events) and prints the decode errors (must be 0) and the length.
   - Send the MP4 to the user.

## Engine cheat-sheet (`engine/` = `web0/`)
- **Shot:**
  ```
  { t0, t1, set, cam: { p, p2, l, l2, fov, shake: [a,b] }, acts: { who: st({x,z,y,ry, poses:[[t,'pose']], faces:[[t,'face']], talk:[[a,b]], move:[[a,b,{x,z,ry,y}]], showAt, hideAt}) }, items: { name: { k: [[t, [x,y,z] | hand(who,'R',off), {r,s,arc,lin}]], show, hide } }, ov: [...], sfx: [[t,'name']], filter }
  ```
  `0` as a time means "shot start".
- **Overlays (`h.js` helpers):**
  - `L(text,t0,t1,{y,size,color,stamp})`
  - `LB` (bottom label)
  - `B(who,text,t0,t1)`
  - `CARD(t0,t1,[[t,text,{strike,color}]],{title,x,y,w,size})`
  - `TM(who,t0,t1,secondsOrKeys,{flick,text,s})`: a glowing countdown above a head
  - `QM(who)`
  - `{k:'hearts'|'spark'|'zzz', who}`
  - `{k:'tint'|'vig'|'rain'|'flash'}`
  - `{k:'counter', a, b, fmt:'{n}'}`
  - `{k:'txt', text, x, y, size}`
  - Use `filter: FB` for a flashback.
- **Poses:** see the `case '...'` list in `lib.js` `pose()`. Common ones:
  - standing: idle, walk, run, talk, point, wave, shrug, cross, nervous, sad, laugh, laughHold, coverFace, grabFace, startled, thinkHand, present, armsOpen, holdUp, give, clap, cheer, thumbs, whisper, mic, phone, carry, eat, sleep, lookUp, lookDown, stepBack, propose, holdHand, cool, dance, magic, paper, salute, scrub
  - seated: sit, sitTalk, sitWrite, sitLaugh, sitSad, sitShiver, sitPoint, sitPresent, sitFold, sitHold, sitEatFork, sitLookDown
- **Elevator story (`LIFT_BUILD`):** an elevator with normal, amber-emergency and dark modes (`lift`, `liftA`, `liftD`), a night lobby, stairs, and a maintenance room. Staging helpers live in `example/elevator/lh.js` (copy it to `web0/`). For floor-sitting, use `y: .42` with `sit*` poses.
- **Time-freeze helpers (added with the "Freeze" video):**
  - In `acts`, `freezeAt: t` holds a character's exact pose and position from time t (no blinking or talking), and `thawAt: t` releases it. `freezeAt: 0` means frozen from the start of the shot.
  - `...FRZ(a, b)` (from `h.js`) adds a cool blue tint, a vignette and a "⏸ 10…0" counter while time is paused.
  - `sets.js` has a FREEZE section (`FREEZE_BUILD`): kitchen, soccer field, architecture studio, pipe room, rooftop at night, street fair, physics lab boards, plus props (iced latte, floating droplets, frozen rain, stopwatch, peas, model, trophy, laptop). `example/freeze/` is a full 10:12 video built with them.
- **Whisper-thought helpers (added with the "Whisper" video):**
  - `TH(who, text, t0, t1, {dx})` shows a lavender thought cloud 💭 above a character, for a heard thought. `WH(who, text, t0, t1)` is a whisper bubble 🤫.
  - Speech bubbles now wrap at about 880 px and stay inside the frame, so long lines are fine.
  - `hand(who, 'H', [0, .6, 0])` attaches an item to the head (for example `headphones`).
  - `sets.js` has a WHISPER section (`WHISPER_BUILD`): library `lib` / `libN` (night), `lecture` (boards `design`, `lounge`), `hall` (lockers), `dorm` / `dormN`, `quad`, `studio`, `dark`; props `plant`, `lounge` (model), `tea`, `headphones`, `glue`, `cart`.
  - Staging that works (`example/whisper/wh.js`):
    - Library: both seated on the north side of the open table, facing the camera: `NO()` / `SE()`; cameras `LIB2`, `CN`, `CS`, `LIBW`. A camera there cannot go past z ≈ 1.4 (a shelf stands at z 2).
    - Lecture: keep the front row (z -3.5) empty when the camera is at the board; use z 0 and 3.5 rows. For a presenter, put the camera at the back, high (`[-.6, 6.8, 5.2]` looking at z -5.6).
  - `example/whisper/` is a full 10:44 video built with them.
- **Cafeteria-owner helpers (added with the "Wren" video):**
  - `sets.js` WREN section (`WREN_BUILD`): `caf` / `cafR` (cafeteria: counter at z -6, tables at (±5, 1.5) and (±5, 7)), `gala` (ballroom with stage at z -8), `dean`, `back` (offices), plus dorm, quad, lecture, lib, dark; props `steamerOld`, `steamerNew`, `bnote` (black notebook), `tray`, `soup`, `spill`, `folder`, `photo`, `knife`, `toast`.
  - Staging that works (`example/wren/wr.js`): server behind the counter `WR()`; counter conversation `WRT()` + `CUS()` with camera `TALK` (the customer is cheated toward the camera so both faces show); seated diners `SEAT(x)` on the north bench facing the camera, wide camera `CAF`.
- **Boxing helpers (added with the "Ring" video):**
  - `sets.js` RING section (`RING_BUILD`): `arena` (ring floor top y 1.2, x -6..6, z -8..4, crowd bleachers), `gym` (heavy bags, training ring floor y .6 at (5,-4)); props: gloves `rgL/rgR` (red), `ngL/ngR` (blue), `xgL/xgR` (black), June's pads `padL/padR`, `hcam` (handheld camera), `belt`, `wraps`, `wbottle`, `ice`, `skip` (rope).
  - Staging (`example/ring/gr.js`): fighters `RH()` / `NO()` cheated toward the camera, cameras `RING`, `RINGC`, `WIDE`; gloves via `GL(who, 'r'|'n'|'x')`.
  - Character names must not clash with older CAST names (an old `noah` exists; this video uses `noahF` / `noahB`).
  - `KEEP_GAP` pauses never exceed the real pause, so a long gap (0.4 s) is safe for a short voice-over.
- **Faces:** smile, happy, laugh, shock, scream, sad, worried, nervous, deadpan, smug, annoyed, determined, sleep, kiss, chomp.
- **SFX names:** the keys of `SFX` in `tools/mix.py`, e.g. crash, alarm, heart, laugh, clap, ding, tick, rewind, magic, sting, slam, rain, crowd, paper, stamp, gulp, thump, shutter.
- **Seated people:** use `y: 1.1` and pose `sit*` on benches and chairs. Each set's comments give the coordinates of its furniture.

## v2 style (since 2026-12-22, "Love Bridge" sample — the user's current rules)
- **Captions:** NO yellow labels / speech bubbles. One white word at a time at the bottom (`.cap` in index.html). Write `a/lines.txt` (one script line per cut segment), then `python3 tools/caps.py PROJECT` → `pN/web/caps.js`. `main.js` hides label/bubble/counter/thought overlays unless `keep: 1`.
- **Motion:** `main.js` blends poses over 0.25 s and adds an always-alive layer (head look, sway, talking gestures). Still change poses every 0.5–0.8 s (`busy(a, b, [poses], step)` in `example/lovebridge/bh.js`) and move characters in most shots.
- **Background:** `skyDome`, `cloud`, `pine`, `bush` helpers in sets.js (BRIDGE section: `BRIDGE_BUILD` = bridge, house, houseN).
- **Audio:** `tools/final2.sh` uses `tools/mix2.py`: real SFX from facebookincubator/meta-open-sound (Oculus Audio Pack 01, CC BY 4.0 — credit it in the YouTube description) and real Meta Piano (CC0) soft music. Clone it to /home/user/facebookincubator/meta-open-sound first. Few SFX, only on-screen actions.
- **Voice FX:** `tools/vfx.py PROJECT` with `PROJECT/vfx.json` (`mega`, `lily` = pitch up, `lloyd` = pitch down, `big` = echo) on cut segments.
