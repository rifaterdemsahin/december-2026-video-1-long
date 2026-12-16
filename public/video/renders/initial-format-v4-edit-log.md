# Edit Log: initial-format-v4 (First A-Roll Render)

## 1. Source Media (ffprobe)
- **Video (`~/Downloads/NINJAV_S001_S001_T031.MOV`)**: 2003.00 s (33m 23.00s), 1920x1080, 50 fps, HEVC (`yuv422p10le`, `bt709`), guide audio `pcm_s24le` 48000 Hz 4ch.
- **Master Audio (`~/Downloads/ZOOM0039.WAV`)**: 2048.19 s (34m 08.19s), `pcm_s16le`, 44100 Hz, 2ch stereo.

## 2. Audio Sync
- **Cross-correlation offset**: `+42,799.44 ms` (`+42.7994 s`, WAV started 42.80 s before MOV; peak SNR `627.6`).
- **Drift check**: first 300 s = `42,799.50 ms`, last 300 s = `42,799.38 ms` (0.12 ms over 33 min).
- **Shared range**: MOV `0.000 s – 2003.000 s`, WAV `42.7994 s – 2045.7994 s` (2003.00 s shared).
- **Loudness**: Master WAV normalized to `-14 LUFS` (`loudnorm=I=-14:TP=-1`), AAC 160 kbps, 48 kHz.

## 3. Green Screen Keying & Despill
- **A-roll panel crop**: `crop=600:660:695:415` (portrait panels) / `crop=620:406:685:420` (landscape endscreen panel).
- **Keying**: `chromakey=0x9be85a:0.12:0.03` (YUV chroma key to handle uneven top-to-bottom lighting without eating skin tones).
- **Despill**: `despill=type=green:mix=0.6:expand=0.12`.
- **10s key test clip**: `/tmp/aroll-work/key_test_10s.mp4`, still frame saved at `public/video/renders/initial-format-v4-key-test.png`.

## 4. Scene Timestamps (S1–S9)
| Scene | Output Start | Duration | Cuts | Source MOV Range(s) |
|---|---:|---:|---:|---|
| S1 · The hook & the two university fails | 0.00s | 159.82s | 11 | 16.0–31.1s, 55.4–76.8s, 86.1–95.6s, 102.2–111.5s, 121.7–148.4s, 159.4–178.4s, 179.5–187.2s, 191.1–203.9s, 219.4–230.3s, 236.6–243.5s, 253.5–272.0s |
| S2 · Reactive vs. proactive computing | 159.82s | 220.46s | 17 | 329.9–344.5s, 358.8–373.5s, 381.5–392.9s, 408.6–412.4s, 416.0–424.2s, 436.9–468.5s, 478.0–486.5s, 499.7–503.2s, 506.5–513.9s, 524.9–538.3s, 541.9–559.5s, 566.2–574.8s, 581.4–594.1s, 609.7–622.1s, 630.3–652.1s, 663.1–680.4s, 687.8–700.7s |
| S3 · Pearson VUE pen & paper strategy | 380.28s | 93.18s | 9 | 729.4–741.1s, 751.2–754.7s, 763.4–777.7s, 792.9–800.3s, 807.0–815.0s, 829.2–844.9s, 852.6–863.7s, 865.7–873.1s, 875.9–890.1s |
| S4 · Domain 1: Agent design & orchestration | 473.46s | 99.50s | 6 | 913.0–925.4s, 935.8–956.9s, 962.5–977.7s, 986.6–1011.1s, 1021.0–1037.8s, 1052.6–1062.2s |
| S5 · Domain 2: Tool & MCP integration | 572.96s | 94.48s | 8 | 1080.5–1120.0s, 1124.3–1133.5s, 1140.9–1145.3s, 1153.3–1162.7s, 1169.1–1177.3s, 1185.0–1192.4s, 1193.4–1199.3s, 1206.4–1216.9s |
| S6 · Domain 3: Reliability, evals & security in prod | 667.44s | 85.04s | 5 | 1245.3–1253.9s, 1267.8–1272.8s, 1281.1–1291.6s, 1299.8–1312.8s, 1313.6–1361.5s |
| S7 · Inside the Skool community | 752.48s | 118.40s | 10 | 1366.5–1388.2s, 1392.8–1409.9s, 1420.5–1423.4s, 1428.1–1446.1s, 1458.6–1472.3s, 1530.3–1533.9s, 1543.8–1548.7s, 1550.9–1556.3s, 1561.5–1580.7s, 1593.1–1605.0s |
| S8 · The career ladder: Delivery Pilot → Forward Deployed Engineer | 870.88s | 146.98s | 14 | 1625.6–1642.3s, 1660.1–1666.0s, 1670.7–1673.3s, 1683.4–1687.5s, 1690.2–1708.8s, 1725.6–1730.8s, 1732.0–1736.6s, 1737.7–1742.1s, 1761.3–1772.2s, 1774.2–1804.7s, 1813.2–1821.1s, 1823.4–1832.9s, 1848.6–1857.3s, 1864.9–1882.2s |
| S9 · Outro & call to action | 1017.86s | 43.26s | 2 | 1900.2–1917.4s, 1977.2–1999.2s |
| **Total (incl. 3.5s outro)** | **0.00s** | **1064.62s** | **82** | — |

## 5. Flagged Lines (Whisper vs. `spec/render/screenplay.mjs`)
### Skipped / Merged in Neighboring Whisper Segments
Note: Whisper merged these short lines into adjacent segments; all 4 were actually spoken in the recording.
- `S2[1]`: For the last twenty years, we lived in the reactive computing era.
- `S2[13]`: Second, security adaptation.
- `S2[17]`: Third, continuous training and upskilling.
- `S4[2]`: In demos, it looked like magic.

### Repeated Lines (Final Clean Take Kept)
- `S1[0]` (2 takes at 16.2s, 23.3s)
- `S1[11]` (2 takes at 247.6s, 261.0s)
- `S2[0]` (2 takes at 291.4s, 330.0s)
- `S3[6]` (2 takes at 852.7s, 865.8s)
- `S5[4]` (2 takes at 1153.4s, 1243.1s)
- `S7[2]` (3 takes at 1414.5s, 1418.0s, 1420.6s)
- `S7[5]` (4 takes at 1485.5s, 1530.4s, 1533.7s, 1543.9s)
- `S8[3]` (2 takes at 1677.9s, 1683.5s)
- `S8[5]` (4 takes at 1718.2s, 1725.7s, 1793.5s, 1813.3s)
- `S8[7]` (3 takes at 1747.3s, 1755.5s, 1761.4s)
- `S9[1]` (3 takes at 1928.5s, 1955.5s, 1977.3s)

### Changed / Paraphrased Lines (similarity < 0.72)
- `S1[0]` (sim=0.55): *is about writing clever prompts or memorizing few shock templates you are going to fail.*
- `S1[1]` (sim=0.62): *I'm coming from the dinosaur era of education. I am coming from the dinosaur era of education.*
- `S1[3]` (sim=0.46): *I actually tried universities twice and failed board times, once paid, once for free.*
- `S1[4]` (sim=0.67): *Honestly, trying to move around academics is trying to turn a cruise ship with a canal panel.*
- `S1[5]` (sim=0.23): *And you know what happened to myself. I realized that I had this big opportunity right now that failing twice did help me to come up with the delivery pilot community.*
- `S1[7]` (sim=0.57): *Today, the tutor is shifting from a lecture at a podium to an AI tutor sitting beside you. We created the delivery pilot partners, the pilots, where you can constantly ask, learn, build and iterate with AI to make sure that you have the skills you need to be able to learn and interact with AI.*
- `S2[4]` (sim=0.6): *That area is over right now.*
- `S2[6]` (sim=0.65): *And here is the financial and architectural reality that dinosaur era lectures aren't preparing the students for.*
- `S2[7]` (sim=0.34): *In a proactive era, you spend money on a continuous basis. You aren't just paying one time. You aren't paying just one time development costs anymore.*
- `S2[16]` (sim=0.68): *Security isn't a one time audit. It is continuous runtime guardrail. Security isn't one time audit. It is continuous runtime guardrail layer that inspects inputs and tool permissions on every single execution.*
- `S3[2]` (sim=0.71): *When you take a proctor of the exam online from home, you are locked into steering at your screen, not much space to move, no scratch pad, no looking away, no sketching things out.*
- `S4[1]` (sim=0.56): *When I started building my own bots, I made the classical mistake. I gave a massive prompt access to 15 tools and told it to figure it out everything. It's like the Dan Kruger effect in action. You try to do everything all in one go with not that much of information.*
- `S4[4]` (sim=0.67): *This exam tests your discipline and control around the flow.*
- `S5[1]` (sim=0.65): *The integration this is another area where traditional university courses fail flat because academic exercises rarely deal with messy third party APIs which are written by humans or not paid the technical debt.*
- `S6[2]` (sim=0.65): *The exam tests how you prove it. The exam tests how you prove it with 10,000 times in a row.*
- `S6[3]` (sim=0.53): *Evals over wipes the deterministic grading scripts, large language model judge pipelines and automated regression suites are the key pieces that you need to work on.*
- `S6[5]` (sim=0.67): *The runtime guardrails preventing prompt injection coming from the external tools forcing a least privileged MCP permissions and placing human in the loop gates before irreversible actions is very important.*
- `S7[0]` (sim=0.69): *Now after facing twice with my journey in the academic world, I learned to adapt this. I didn't just pass this exam and keep my notes locked away in a private folder.*
- `S7[1]` (sim=0.64): *I build out the exact study pages, the architectural breakdowns and interactive AI assistant labs in our school communities so you can learn to build and iterate alongside of our AI tutor and with our delivery pilots.*
- `S7[3]` (sim=0.7): *Here is the main circular page. We mapped out our single exam domains alongside the actual both architecture we are building north love just the exact patterns for agent state MCP error handling and production evils.*
- `S7[5]` (sim=0.71): *It's seeing members actually put this into practice and pass.*
- `S7[8]` (sim=0.64): *This isn't a knowledge throwaway after the test day. It is the exact skill set you will rely on for the rest of your career either as a professional or as a business.*
- `S8[1]` (sim=0.43): *In our community we have mapped out two step progression for this exact feature. In our community we mapped out clear two step progression for this exact feature.*
- `S8[5]` (sim=0.67): *We believe the delivery pilot stage is very critical to be able to reach the forward deployed engineers.*
- `S9[1]` (sim=0.65): *And if you want to go deeper into the second step and a forward deployed engineer actually does, day to day, what the job ad looks like and why nobody is training you for it, wait for the upcoming video, I will talk more about it and mention it in your comments. See you next time, bye bye bye.*

### Added / Ad-Libbed Segments
- seg 9 (`179.6–187.0s`): *High-tech is the AI, high-touch is the pilots in our community that's going to help you in your journey.*
- seg 57 (`1193.5–1199.1s`): *So you are giving hints to the AI to sort the problems out in the first place.*
- seg 65 (`1328.4–1332.8s`): *I do that also in my daily life because I have to pay the models.*
- seg 67 (`1350.4–1361.3s`): *I have built more than 600 plus GitHub repos. I need to make sure when I am needed is very, very critical to be able to secure it is very critical.*
- seg 69 (`1379.7–1388.0s`): *I learned that the peer to peer learning is the key and being able to leverage the AI at the same time is the new world.*
- seg 92 (`1737.8–1741.9s`): *We start with integration, go to delivery then to deployment.*
- seg 99 (`1823.5–1832.8s`): *It is the gap that is going to fill the skills and make sure the enterprises and the people are able to deliver.*
- seg 106 (`2001.6–2003.0s`): *Thank you.*
