# Changelog

All notable changes to the I Passed the Claude Architect Exam. Here’s What It Actually Tests workspace. The app version is in `package.json` and reported by `/healthz`.

## 0.7.30 · Include previous Claude Duet ad campaign & YouTube Analytics results

- 📉 Added the previous advertised video (`BWLZbg5IXcU`, `claude-duet · min-spend`, `14–19 Dec 2026`, `£3.90` cap) setup & observed YouTube Analytics results (`57` Data API / `42` Analytics views, `31.2%` avg view pct, `0` `ADVERTISING` views, `0` subs) into `public/data/ads-launch.json`, `public/ads.html`, and `/why`.
- ✅ Marked the Delivery Pilot GBP account (`account`, `billing`, `link`) readiness ticks verified from `claude-duet.fly.dev` (`14 Dec 2026`) while holding `campaign`, `exclusion`, `budget`, `guard`, and `hourly` for the `0MnWa7aAZFs` test.

## 0.7.29 · Ad launch decision & YouTube Analytics rationale recorded (§6.2)

- 📊 Pulled 28-day YouTube Analytics (`728` subs, `57` median baseline views, `28.7%–31.2%` Claude avg view percentage) + inspected Google Ads (`accounts.google.com` auth required, all 8 manual setup steps pending), recorded the analytical decision & rationale in `public/data/ads-launch.json` (rendered on `/ads`), `/why`, `/retro`, and remembered the `info@deliverypilot.net` GBP Expert-mode account in `AGENTS.md`.

## 0.7.28 · YouTube Ads minimum-spend plan configured for 0MnWa7aAZFs (§6.2)

- 📣 Updated `defaultAds()` in `server.mjs`, `spec/ads/RUNBOOK.md`, and created `public/data/ads-launch.json` for `https://www.youtube.com/watch?v=0MnWa7aAZFs` (`claude-architect-exam · min-spend`, `£3.90 GBP` / `≤ $5 USD` hard cap, `£0.65/day` over `6` days, cold-audience exclusion + curiosity headline/copy + `/api/ads/guard.js`).

## 0.7.27 · Post-upload YouTube Claims & Daily Release Cadence Gate (§25.1)

- ⚖️ Added `tools/youtube/claims-gate.mjs` and documented **§25.1 Post-upload Claims & Daily Release Cadence Gate** in `spec/MASTER_SPEC.md`, `spec/REUSABLE_PATTERNS.md`, and `G3` (`g3-claims-release` in `public/data/lessons.json` / `spec/LESSONS.md`): after uploading as `private`, verify `/claims` (`https://studio.youtube.com/video/<id>/claims`), check whether any video on the channel already released today, and prompt the creator to either publish online (`--publish-now`) or schedule (`--schedule <ISO8601>`).

## 0.7.26 · MASTER_SPEC sync: §6.5 Generations ledger & latest reusable patterns

- 📐 Added **§6.5 Generations ledger & type filters** and updated §0, §2, and §4 in `spec/MASTER_SPEC.md` so the complete `/generations` taxonomy (`voice-clone`, `tts`, `image`, `video`, `thumbnail`, `music`, `sfx`), `#typeChips`, inline players, copyable IDs, filtered `/api/generations.zip`, `§6.4`, and `§25` live in the portable specification and templates.

## 0.7.25 · Checkpoints: visual emojis across every gate check & control

- ✨ Prefixed all `33` gate checks across `G0`–`G3` in `public/data/lessons.json` (`spec/LESSONS.md`) with clear topic emojis (`🎯`, `📋`, `🪰`, `🔐`, `💻`, `🧹`, `🛡️`, `✅`, `🏷️`, `🎨`, `❄️`, `🎥`, `🟩`, `📐`, `🎙️`, `🎬`, `🗣️`, `🔁`, `🧽`, `⏱️`, `⏪`, `🔀`, `✂️`, `🖼️`, `💬`, `🚫`, `🔍`, `✨`, `🖨️`, `🧲`, `☁️`, `🌐`, `🧠`), plus visual emojis across `public/checkpoints.html` and `public/assets/lessons.js` (`🕒`, `🔗`, `📚`, `📝`, `📊`, `🔄`, `🛟`).

## 0.7.24 · Private YouTube upload & reusable Data API uploader

- 📺 Added `tools/youtube/upload.mjs` (reusable YouTube Data API v3 resumable uploader with Chrome loopback OAuth refresh into Key Vault `youtube-token-rifaterdemsahin`, online gate verification, chunked MP4 upload, and custom thumbnail set).
- 🚀 Uploaded `initial-format-v12.mp4` (`346.7 MB`, Private) to **Rifat Erdem Sahin | Master AI and Build The Future** (`https://youtu.be/0MnWa7aAZFs`) with `"I Passed the Claude Architect Exam — It’s Not Prompting"` and custom curiosity thumbnail applied; updated `/api/publish`, workflow, and Azure release snapshot.

## 0.7.23 · Generations ledger: complete asset catalog & type filters

- ✨ Updated `public/data/generations.json` (`41` items, `$1.39` tracked spend) to include every completed generation across the project: **Voice Clone** (`voice-clone`: `vc_s1_bridge`, `vc_s7_lab`, `vc_s9_cta`), **TTS Voice-Over** (`tts`: ElevenLabs + Kokoro), **Images** (`image`: fal.ai, lettered comics, Canva still), **Video** (`video`: Canva H3 Max clip), **Thumbnails** (`thumbnail`: curiosity cover), **Music** (`music`), and **Sound Effects** (`sfx`).
- 🔍 Updated `public/generations.html` with synced `#kind` dropdown + clickable type-count chips (including `🗣️ Voice Clone`), inline video/audio/image players, and ZIP bulk download filtered by type (`/api/generations.zip?kind=…`).

## 0.7.22 · Curiosity Packaging, Checkpointed Sign-Off & Azure Release Backup

- 🧲 **Curiosity Packaging Rule (§6.4):** Thumbnail, title (`≤70` chars), and top-2 description lines always open an information gap without spoiling the payoff or using unverified numbers (`spec/render/packaging.json`, `tools/render/build-thumbnail.mjs`, `GET/POST /api/publish`, `public/videos.html`).
- 🚦 **Checkpointed Review PDF Sign-off & ☁️ Azure Release Storage (§25):** `/checkpoints` now surfaces **Open Review PDF**, **Confirm Review PDF** (auto-ticking `g3-pdf` via `/api/review-signoff`), **Curiosity check (`g3-curiosity`)**, and **Save Data to Azure Storage** (`g3-azure` via `POST /api/azure/backup` + `tools/azure/save-release.mjs` → `dpprojects/states/<app>/<render>/`, tracked in `public/data/azure-release.json`).

## 0.7.21 · Render v12: voice-clone bridges & color-coded frame transitions

- 🎬 New render `initial-format-v12` (`12:13`, `-14.7 LUFS`): tightened S1 opening (`vc_s1_bridge.mp3`), S7 Skool working-lab framing (`vc_s7_lab.mp3`), and clean S9 CTA (`vc_s9_cta.mp3`) generated with the creator's voice clone (`fal-ai/minimax/speech-2.8-hd`), plus fixed drifted captions (`Claude Architect`, `Dunning-Kruger`, `Delivery Pilot`, `Skool`).
- 🧩 `tools/render/aroll-render.mjs` now supports per-cut `audioFile` overrides in cutlists (`spec/render/aroll-v12-cutlist.json`) and safely renders slide/hold frames without failing when a shot has no A-roll camera segments.
- 🎨 `public/frames.html` and `tools/hyperframes/extract-frames.mjs` color-code storyboard cards (`shotKey`, `slide`) with left accent borders and change pills (`🎬 Scene`, `🔄 Visual Change`, `↪ Same`) so every frame transition stands out cleanly.
- 💰 `public/data/generations.json` updated with the 3 voice-clone clips and `initial-format-v12` usage tracking; `public/review.html` defaults to `format-v12`.

## 0.7.20 · A-roll render v10: clean key, no gaps, the creator's 13 notes

- 🎬 New render `initial-format-v10` from the 13 review notes on v9: the marked cuts are out, the doubled line is gone, silences are trimmed, and slides come up on their own line.
- 🟩 New green-screen key against a clean plate (`tools/render/aroll-key.py`): the head and hair stay whole with a light behind them. Spec §23, lesson L27.
- ✂️ `tools/render/tighten-cutlist.mjs` and `time-cutlist.mjs`: pauses measured on the waveform, frame-exact pieces, repeated lines reported (L28).
- 🧭 `aroll-render.mjs` refuses a slide whose line is not spoken, has `--plan`, dissolves between talent and slides, and plays generated clips inside a slide (L29).
- 🚢 Cruise ship and canoe paddle clip (Canva, no text in the picture), proposed on /frames; three real Skool captures with names and faces blurred (L30).
- 📐 The spec now names `/api/generations.zip`, `public/data/generations.json` and `tools/fal/broll-gen.mjs`.

## 0.7.19 · Studio: better key with the setup you have

- 🟩 `/studio` now opens with a **Better green-screen key with the setup you have now** card: zoom to 50 mm so the frame fits the 2 m screen, step forward from 0.55 m to about 1.15 m (positions for talent, boom, key light), screen lights from the sides instead of right behind the talent, the side light as a hair light, the Ninja waveform check (screen flat at 40–50 %), clothes and hair; plus which render to-do items a better shoot removes (only the key). Spec §5.5.1, lessons L14/L15.

## 0.7.18 · Checkpoints page, deploys from GitHub, Home studio

- 🚦 New `/checkpoints` page (📐 Spec & Ops): the four gates on their own, each check linking to its lesson on `/lessons`; `/lessons` keeps the register and the issue inbox. Shared client `public/assets/lessons.js`. Spec §21.
- 🚀 Every merge to `main` now deploys from GitHub Actions (`.github/workflows/fly-deploy.yml`: `npm run check` → `flyctl deploy` → waits for `/healthz` to report the new version) with the repository secret `FLY_API_TOKEN`, so the Mac no longer has to stay awake (lesson L03 closed). Spec §10.
- 📐 Full spec audit of the project (all 36 PRs, the project chat and the A-roll branch): new §22 **where work runs** (cloud agent, the Mac through Remote Control, GitHub Actions, a delegated local agent), §23 **A-roll from the shoot to the first render** (the delegation prompt, sync, key, cut, caption and edit-log defaults from the first A-roll renders), §24 **spec coverage check** (`tools/spec/coverage.mjs` in `npm run check`); six unnamed files added to `REUSABLE_PATTERNS.md`; lesson L26.
- 🧩 The new-video kit now carries `.github/workflows/`, `public/assets/*.html` (the Studio planner) and `tools/**/*.py` (thumbnail compositor, comic lettering, kokoro-onnx VO) (`spec/templates/tokens.json`, `templates.mjs`).
- 🔒 The deploy workflow installs flyctl 0.5.36 from the official release, checked against its SHA-256, instead of `superfly/flyctl-actions@master`, so nothing unpinned runs beside the Fly token.
- 🏠 Shoot-day location defaults to **Home studio**; a one-time store migration replaced the saved street name, and the old name is gone from the changelog (lesson L17 closed). Spec §5.6.

## 0.7.17 · Lessons & prevention system

- 🧠 New `/lessons` page (📐 Spec & Ops): **four gates** every video passes (G0 before the script, G1 before the shoot, G2 after the shoot, G3 before anything goes online) with saved ticks and notes, a **📥 issue inbox**, and the **lessons register**: 25 lessons from this video (deploy target, Fly limit, Mac asleep mid-deploy, keys in chat, blocked hosts, thumbnail rounds, unverified 92%, screenshot hygiene, script edits after VO, delivery drift, sync, template room, green spill, lens wider than the screen, checklist growing piecemeal, location privacy, template leftovers, caption terms, cut rules…), each with root cause, prevention and the file that enforces it. `/api/lessons`, `public/data/lessons.json`, spec §21, `spec/LESSONS.md`.
- ✅ `npm run check` validates the register (`tools/spec/lessons.mjs`): enforcing files exist, every partly/open lesson has a gate check, `spec/LESSONS.md` is in sync.
- 📐 Spec: §21 added; §7 starts with G0 and runs G1–G3; §10 adds the lesson check and `caffeinate` deploys; header and §19 links now name this workspace. AGENTS.md gets a **Project facts** table (deploy target, Key Vault, repo path, Mac-only steps, standing rules). Workflow: gate tasks in the script, shoot and publish stages.
- Version note: 0.7.15–0.7.16 are used by the unmerged A-roll render branch.

## 0.7.16 · Review feedback learner, /generations ledger, 1.1x v6 A-roll render

- 🧠 Skill: added `spec/skills/review-feedback-learner/SKILL.md` to extract reusable production rules from `/review` bulk feedback into `spec/MASTER_SPEC.md`.
- ✨ Generations: added `/generations` (`public/generations.html`, `public/data/generations.json`) listing every AI-generated music, SFX, and B-roll asset with model, cost, prompt, and rationale. Spec §6.
- 🎬 Review UI: added Subtitle cue jump dropdown (`#subSel`) and Sound Effect audition dropdown (`#sfxSel`) to `/review`, defaulting to `initial-format-v6.mp4` (`14:53`).
- 🎞️ Render v6 (`tools/render/aroll-render.mjs`, `tools/render/slides.mjs`): `1.1x` speed-up, silence-trimmed (`> 0.42 s` gaps removed), last-take-only cuts, zero-stretch aspect-matched A-roll with hands-out-of-box framing, smooth `ffmpeg`-synthesized SFX, script-corrected non-overlapping red-in-white captions, blurred `.ghost` previews, and 9 new review-requested visual slides.

## 0.7.15 · Early fal.ai music & SFX, zoomed A-roll key, word-animated red-in-white captions

- 🎵 Sound & Music: `tools/fal/music-and-sfx.mjs` generates the ambient music bed (`cassetteai/music-generator`) and transition SFX (`whoosh`, `pop`, `hit` via `cassetteai/sound-effects-generator`) early on for initial renders, mixed with ducking at `-14 LUFS` in `tools/render/aroll-render.mjs`. Spec §6.
- 🎬 A-roll & Subtitles: `tools/render/aroll-render.mjs` zooms in on the talent (`crop=480:528:755:410`), fixes hair/head keying (`chromakey=0x8be44d:0.12:0.03` + `despill`), keeps `.lower` bars clear of the A-roll panel, and renders word-by-word animated **red-in-white** captions from Whisper word timestamps (`initial-format-v5`). Spec §2, §6.

## 0.7.14 · Reverse response: how we decide what to shoot

- 🔎 Research menu: 🎯 **Reverse response: what to shoot ↗** links to <https://reverse-response-marketing.fly.dev/>, the creator's tool for deciding the next video's topic. Spec §16.4.

## 0.7.13 · Your studio layout saved

- 🟩 Studio: **Your Layout** is now the real room as exported on 16 Dec (desk behind the camera side, TV on the left wall, pegboard on the right wall, boom bar over the talent); the export is kept in `spec/studio/layout-2026-12-16.txt`. Spec §5.5.

## 0.7.12 · Face and hands hints, outside-noise check, "deployed … ago"

- 🎭 Prompter: every delivery cue now says how to show it on camera, `[🙂 face … · ✋ hands …]` (`face` / `hands` in `spec/render/emotions.json`, 85 sentences), on screen, in 📋 Copy for Elgato (where the cue changes) and in the PDF. Spec §5.3.
- ✅ Production: 🔇 outside noise check (👶 crying kids, 🐕 dogs, 🚧 building work, 🚗 traffic, 🔔 doorbell, 📵 phone silent, 🪟 window shut while rolling), 30 steps. Spec §5.6.
- 🦶 Footer: `App vX · deployed <time> · machine N : Deployed 14 minutes ago`, refreshed every minute. Spec §5.

## 0.7.11 · Real studio room and Sony ZV-1, red-light check, Clear

- 🟩 Studio: the room is now 2.10 m × 3.30 m; the camera is the Sony ZV-1 with its 24 / 35 / 50 / 70 mm (full-frame equivalent) zoom cone (horizontal FOV = 2·atan(18/f)) and a frame-width readout at the talent; new gear: 🪑 desk, 📺 TV, pegboard and overhead boom bar (resizable length); the door is hinged at the right wall so it opens flat to the wall (with a diagnostic). A layout saved for the old 2 m × 4 m room is scaled into the new one once. Spec §5.5.
- ✅ Production: 🔴🔴 see both red lights (Zoom H1n audio, Ninja V5 video) before the script rolls (29 steps); 🧹 Clear empties the whole board (ticks, notes, every scene's status and takes) after a confirm. Spec §5.6.

## 0.7.10 · Four more shoot-day checks

- ✅ New steps: 📅 check the next meeting (record after a long one), 🔌 cables to the Ninja V5 and Zoom H1n without moving them, 🖥️ front and side confidence monitors, 🟩 green screen key test on the test shot (28 steps). Spec §5.6.

## 0.7.9 · Checklist saves for sure, shoot day auto-fill, more checks

- ✅ The shoot-day checklist saves at once (device copy + server, flushed when you leave the page) and shows ✅ Saved. Spec §5.6.
- 📅 Shoot day fills itself with today, the current time and the studio location; 🕒 Now resets the time.
- New steps: 🍵 tea in the room, 📝 pen and paper, 🎥 visual test shot, 🎙️ audio check, 🖥️ confidence monitor check (25 steps).

## 0.7.8 · Studio image shows form values

- 🖼️ Export to image now keeps typed text, sliders and selections (the Selected item name and rotation were blank). `dom-to-png.js` copies form state. Spec §5.5.

## 0.7.7 · Shoot-day checklist, Studio export to image

- 🎬 Production: the checklist is now your shoot-day routine, in your order (power up, prompter & monitors, lights, set & camera, wrap up, pages to open) with links to the Prompter, Frames and Studio pages, a done count and ↺ New shoot day. Spec §5.6.
- 🟩 Studio: 🖼️ Export to image saves the floor plan, spacing telemetry and studio check as a PNG (`public/assets/dom-to-png.js`, no library). Spec §5.5.

## 0.7.6 · Copy the script for Elgato Prompter

- 🎙️ Prompter: **📋 Copy for Elgato** copies the script as plain text (scene markers, one sentence a line, emoji cues when Emotions is on, the picked scene only when filtered), ready to paste into Elgato Prompter. Spec §5.3.

## 0.7.5 · Key Vault prerequisite, ElevenLabs voice-over

- Prerequisite: store the fal.ai key in Key Vault from a terminal without showing it (`read -s … az keyvault secret set …`), on `/prerequisites` and in spec §8.0, with the rotation rule.
- The 🎧 Prompter player gets the ElevenLabs voice-over (fal.ai, voice Daniel) once generated on the Mac.

## 0.7.4 · UML dependencies, voice-over player

- 🕸️ `/dependencies` now draws a UML dependency diagram; click any connection to leave feedback on it (saved to `/feedback`). ElevenLabs voice-over and the Prompter are boxes in it. Spec §5.4.
- 🎧 `/prompter` gets a mobile-friendly voice-over player: big play button, scene chips, scene and full MP3 downloads, ElevenLabs or Kokoro voice, the prompter follows the scene. New `tools/fal/elevenlabs-vo.mjs` makes the ElevenLabs MP3s through fal.ai. 🖨️ Frames PDF link on the Prompter. Spec §5.3.

## 0.7.3 · Studio, Production, page visibility

- 🟩 Studio page in Previs & B-roll: the 2 m × 4 m green screen A-roll room planner (drag and rotate gear, lens field of view, diagnostics, export feedback); your last layout is kept. Spec §5.5.
- 🎬 Production page in Previs & B-roll: the shoot-day board with day details, gear check and every scene's status, takes and best take, saved to the site. Spec §5.6.
- 🧭 Menu manager: 👁 Visible / 🙈 Hidden per page hides it from both menus (the URL still works). Spec §5.

## 0.7.2 · Prompter emotions, full-text PDF

- 🎭 Every sentence of the script has a delivery cue (emoji + emotion, `spec/render/emotions.json`). The Prompter shows it above each sentence (🎭 Emotions toggle) and the ⬇ PDF prints the emoji beside a grey cue line. Emoji images come from `tools/script/render-emoji.mjs`. The PDF carries the full text of every scene. The dependency map checks that every sentence has a cue. Spec §5.3, §5.4.

## 0.7.1 · Prompter PDF, script dependency map

- 🎙️ Prompter: **⬇ PDF** button, a big-type A4 reading copy of the latest script (`/api/prompter.pdf`, follows the scene filter and framing toggle). Spec §5.3.
- New 🕸️ Script dependencies page in the Spec & Ops menu: a live map of every place the script feeds (screenplay, seed JSON, live script, voice-over, render, frames + Review PDF, sign-off, publish), each box in sync or stale, with its update command (`/api/dependencies`). New `tools/script/push-script-version.mjs` saves the edited script as a new version on the site. Spec §5.4, AGENTS.md.
- Script edits from the prompter feedback: S1 "…work with universities, which failed both times.", S2 "real agents with AI", S9 "watch the upcoming video for it." S1, S2 and S9 re-voiced; new render initial-format-v3 with frames as the frames candidate.

## 0.7.0 · Prompter

- New 🎙️ Prompter page in the Previs & B-roll menu: a teleprompter on the latest script version, one sentence a line, scene headings with framing notes, speed in words per minute, size, mirror, full screen and keyboard control. Spec §5.3.

## 0.6.9 · Online gate: Review PDF sign-off

- Guardrail: a render goes online only after Erdem confirms its 🖨️ Review PDF. `/frames` has ⏳ Confirm Review PDF (`/api/review-signoff`), the workflow gets `publish.review-pdf-ok` before the upload, and `/videos` and `/short` show a 🔒 banner until it's confirmed. Spec §6, AGENTS.md.

## 0.6.8 · Simple frames print, arrow keys

- 🖨️ Review PDF: a simple A4 print, four frames a page with big timecodes, the spoken line, your notes and a tick box (23 pages, 2.9 MB, was 87 pages / 11 MB). The detailed deck is still there as ⬇ X-sheet PDF. Browser print of `/frames` is now white and two-column.
- ↓ / ↑ move between frames anywhere on the page; Space plays the current one with sound. Spec §6.

## 0.6.7 · Player waits for the sound

- The cell player shows "⏳ Loading…" and holds the picture until the audio is ready, so the first play no longer jumps back. Frame images carry the extraction time in the URL, so re-extracted frames show at once despite the browser cache.

## 0.6.6 · Cell player, faster frames

- `/frames`: each card gets a cell player under START / MID / END: live view, ▶ Play with audio, scrub with START / MID / END markers, 0.5×/1×, Loop, ±1.5 s around the cut.
- Faster: 960 px `-sm.jpg` copies for the board (12 MB → 2.7 MB for v2), light thumbnail copies, ETag/304 on every file, a day's browser cache for media, render video not preloaded. Spec §6.

## 0.6.5 · Title and thumbnail on the frames

- `/frames` opens with a title & thumbnail card: the video title (with character count), the YouTube thumbnail at full and search-result size, and frame 1, plus a feedback box for them. Spec §6.

## 0.6.4 · START / MID / END open in the modal

- Clicking a START, MID or END pose on `/frames` opens it large in the media modal (live pose at that time, caption with timecode, frame and line; ◀ ▶ through the three). `MediaModal.openNode()` added. Spec §5.2.

## 0.6.3 · Frames card layout, media in a modal

- `/frames` card: the X-sheet panel moves directly under the frame still and gets a wider 4-column grid (every field visible without scrolling); the START / MID / END strip moves to the right column under the feedback box.
- Images and videos open in a modal popup on `/frames` and `/shotlist` (`public/assets/media-modal.js`): shot strip, B-roll stills, ▶ Full render. Spec §5.2 + §6.

## 0.6.2 · Lettered comic panels

- The three S1 comic panels were regenerated text-free at 1920×1088 (fal.ai) and lettered in `tools/render/letter-comics.py` (banner, REJECTED / DENIED stamps, THUD!, BOING!, "AI Agents & MCP", "Syllabus 2014"). They replace the first drafts on `/frames?v=initial-format-v2` as 🟣 proposed.
- Spec §6: generate comic and illustrated shots without text, then letter them in code.

## 0.6.1 · Generated shots proposed in the frames

- Four fal.ai drafts from the screenplay (S1 T-Rex lecture, attempt #1 rejected, attempt #2 denied; S3 overhead sketch) added to the shot list as 🟣 proposed; they show in the `/frames?v=initial-format-v2` shot blocks and stay out of the render until approved. Canva was tried first (one image made, then credit cooldown). The fal key is in Key Vault only.

## 0.6.0 · Exam prep, screens in the frames, shot gate

- Skool Exam Prep captured (q56 lesson + the Animated Questions list: 57 animated exam questions, q1–q58) and added to the shot list for S3.
- New `screen` slide: the shot-list screenshots now appear in the frames (S1 LinkedIn certificate, S3 exam prep, S5 error handoff, S7 classroom + Module 3). Frames candidate `initial-format-v2`; `/review` keeps v1 current until the frames are approved.
- `/shotlist` lists the 22 animations the render created, per scene, with timecodes (`tools/render/sync-shotlist-animations.mjs`).
- Spec §6 guardrails: shot gate (proposed → frames approved → render) and generated shots (Canva first, fal.ai second, key only in Key Vault, no likeness or logos, generator labelled). `/frames` shows proposed shots with a 🟣 badge.

## 0.5.1 · Cleaner Skool screens

- Skool screenshots cropped to the content: no unread badges, no other community icons; the "todo: video would be placed here" line removed from both lesson screens.

## 0.5.0 · Frames first, Skool + LinkedIn screens in the shot list

- Spec §6: review `/frames?v=<render>` before the render on `/review`; new workflow task `frames-review`.
- Captured in Erdem's Chrome: Delivery Pilot classroom certification courses, CCA Module 3, the Error handoff formatting lesson, and the LinkedIn certifications panel (cropped: no ads, no other people). In `public/video/assets/broll/screens/` and the shot list (S1 certificate proof, S5, S7, S8).
- `/shotlist` shows a B-roll entry's still, source and capture date; `public/video/scenes.json` now carries the 9 scenes of initial-format-v1.

## 0.4.3 · Solid green on the thumbnail

- "92%" and the tick are kept whole in front of the shadow (the text mask now includes green letters), so they no longer look patchy.

## 0.4.2 · Thumbnail polish

- Jacket fades out sideways before the headline (no hard vertical edge); PASSED letters sit on top with a soft shadow (no square notch).
- Rebuilt left shoulder slopes out from the collar and is smoothed (no ragged edge); stray fragments removed.

## 0.4.1 · Thumbnail fixes

- The shoulder no longer covers the "P" of PASSED: panels and headline sit in front of the face.
- No hard jacket edge on the left (the hidden shoulder is rebuilt) and no fade in mid-air (the body runs off the bottom edge).
- No dashed outline left around the face.

## 0.4.0 · Thumbnail with Erdem's face (MASTER_SPEC §6)

- `/review` and `/videos` show the new YouTube thumbnail: PROMPTS ❌ → AGENTS + MCP ✅ · PASSED 92%, with Erdem's cut-out face in place of the silhouette (no #OPENTOWORK ring, no YouTube icon).
- New `tools/render/compose-thumbnail.py` (rembg cut-out + clean-up + composite); sources in `public/video/assets/thumbnail/`.

## 0.3.1 · 🗒️ Erdem's four working docs on /notes

- Added to `public/notes/` and `public/data/notes.json`: the 9-scene screenplay (PDF) and three thumbnail concepts (What It Tests, Not About Prompts, Prompts vs Agents + MCP).
- The "Passed 92%" on the third thumbnail is marked `[CONFIRM]` until the score is verified.

## 0.3.0 · 🗒️ Notes page for working docs (MASTER_SPEC §16.3)

- New `/notes` page in the 🔎 Research menu, linked from `/research`: Erdem's working docs from `public/notes/`, listed in `public/data/notes.json`, with filter, download and in-page preview.
- `MIME` serves `.docx`, `.pptx`, `.xlsx`, `.csv`, `.jpeg`.
- Spec: new reusable pattern §16.3, §0 feature index, §5 nav, `REUSABLE_PATTERNS.md`, `AGENTS.md`.

## 0.2.0 · Initial render from the screenplay (initial-format-v1)

- `spec/render/screenplay.mjs`: Erdem's screenplay as 9 scenes (3 acts), spoken text verbatim, one beat list per scene (which visual shows from which sentence).
- `tools/kokoro/kokoro-onnx-vo.py`: Kokoro v1.0 voice-over without Docker (kokoro-onnx, voice `bm_daniel`), writing the §6 `<ID>.mp3` + `<ID>.words.json` contract. Sentence spans exact, word times estimated by characters.
- `tools/render/slides.mjs` + `tools/render/initial-format-render.mjs`: HTML slides screenshotted by Chromium (A-roll placeholders, comic panels, eras diagram, three engines, Pearson VUE sketch, domain lower thirds, MCP JSON, eval matrix, Skool and wins placeholders, career ladder, end screen) → ffmpeg MP4 with burned 8–12-word captions, −14 LUFS.
- Render `initial-format-v1` (10:09, 57 shots, 186 cues) is the current render on `/review`; `/frames` has 86 sentence frames.

## 0.1.0 · Created from the video kit (kit v0.6.0)

- Workspace generated with `node spec/templates/templates.mjs new`.
