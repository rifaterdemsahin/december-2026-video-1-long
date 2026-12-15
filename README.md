# I Passed the Claude Architect Exam. Here’s What It Actually Tests

Production workspace for the long YouTube video, created from the reusable video kit in [3d-Animation-Video-On-Real-Problem-Solve-With-AI](https://github.com/rifaterdemsahin/3d-Animation-Video-On-Real-Problem-Solve-With-AI/tree/main/spec) (`spec/MASTER_SPEC.md`).

- Screenplay as data: `spec/render/screenplay.mjs`
- Current draft render: `public/video/renders/initial-format-v1.mp4` (10:09)
- Re-render: `python3 tools/kokoro/kokoro-onnx-vo.py job.json public/video/assets/audio --model kokoro-v1.0.onnx --voices voices-v1.0.bin` then `node tools/render/initial-format-render.mjs initial-format-v2`
- Run the site: `npm start`, then `/review`, `/frames`, `/render`

See `AGENTS.md` and `spec/MASTER_SPEC.md` for the full pipeline.
