# initial-format-v10 · edit log

12:50 (770.4 s), 1920×1080, 30 fps. Full render `initial-format-v10.mp4` (457 MB, on the Mac only); web copy `initial-format-v10-web.mp4` (50 MB, in git, used by `/review`).

- **Sources:** same raw video, synced voice and 1.1× pace as v9. Cut list `spec/render/aroll-v10-edits.json` → `aroll-v10-cutlist.json` (306 pieces, 116 s removed from v9's speech track).
- **Key:** clean plate `spec/render/aroll-clean-plate.png`, `tools/render/aroll-key.py`.
- **Loudness:** −14.7 LUFS integrated, −0.5 dBFS peak.

## The 13 notes on v9

| # | v9 time | Note | v10 time | Result |
|---|---|---|---|---|
| 1 | all | Head and hair not OK | all | Clean-plate key; crown and hair whole at every checked frame |
| 2 | 0:15.9–0:16.5 | Cut out | before 0:14.4 | Removed |
| 3 | 0:31.5–0:33.3 | Cut out | 0:28.3 | Removed; "I actually tried universities twice" is said once |
| 4 | 0:32.0 | New image text | 0:28.3–0:33.8 | Campus: "Failed at 18. Because I was not interested." Online uni: "Failed at 28", grey "28: I failed because I was too interested." |
| 5 | 0:49.5 | Cruise ship / canoe paddle video | 0:33.8–0:41.0 | Generated clip: books pile up (requirements), paddle shrinks (ability to adapt). Proposed on `/frames` |
| 6 | 1:59.0–2:02.2 | Cut out | around 1:42 | Removed |
| 7 | 2:29.1 | Transition, awkward silent part | 2:06.9 | Silence gone; talent dissolves into the slide |
| 8 | 3:13.6 | Keep one "You aren't paying just one time" | 2:39.5 | Said once |
| 9 | 3:18.2–3:20.1 | Cut out | 2:42.4 | Removed |
| 10 | 3:36.4 | Too much gap before this | around 3:00 | 4.6 s gap gone |
| 11 | 7:04.0 | Too much gap | S4 to S5 | 6.0 s gap gone; also a 10.9 s one at v9 7:52 |
| 12 | 11:12.1 | Image from the Skool community | 9:28.6–9:39.8 | Real exam scenario and checklist page |
| 13 | 11:45.3 | Show the pages from the Skool community | 9:39.8–10:06.3 | Real member post, community feed, then the module page |

## How it was checked

- Silence over 0.45 s in the voice (−38 dB): only the certificate hold (2.3 s) and the end card.
- Final voice transcribed again: no phrase repeated; picture and sound both 770.37 s.
- 18 frames at the changed moments and the contact sheet looked at by eye.

## Open

- Wins page: member name, face and score report are blurred; ask the member before showing them unblurred.
- Canva cost of the cruise clip is `[CONFIRM]` on `/generations`.
- `spec/animation/plan.json` is written for the old frame list, so `/frames` has no motion plan for v10.
