# Changelog

All notable changes to the I Passed the Claude Architect Exam. Here’s What It Actually Tests workspace. The app version is in `package.json` and reported by `/healthz`.

## 0.2.0 · Initial render from the screenplay (initial-format-v1)

- `spec/render/screenplay.mjs`: Erdem's screenplay as 9 scenes (3 acts), spoken text verbatim, one beat list per scene (which visual shows from which sentence).
- `tools/kokoro/kokoro-onnx-vo.py`: Kokoro v1.0 voice-over without Docker (kokoro-onnx, voice `bm_daniel`), writing the §6 `<ID>.mp3` + `<ID>.words.json` contract. Sentence spans exact, word times estimated by characters.
- `tools/render/slides.mjs` + `tools/render/initial-format-render.mjs`: HTML slides screenshotted by Chromium (A-roll placeholders, comic panels, eras diagram, three engines, Pearson VUE sketch, domain lower thirds, MCP JSON, eval matrix, Skool and wins placeholders, career ladder, end screen) → ffmpeg MP4 with burned 8–12-word captions, −14 LUFS.
- Render `initial-format-v1` (10:09, 57 shots, 186 cues) is the current render on `/review`; `/frames` has 86 sentence frames.

## 0.1.0 · Created from the video kit (kit v0.6.0)

- Workspace generated with `node spec/templates/templates.mjs new`.
