#!/usr/bin/env node
// A-roll render builder (phase 2): composites keyed Sony ZV-1 / Ninja V5 green-screen A-roll
// + synced Zoom WAV master audio onto the screenplay slides & B-roll, with 8-12 word captions
// and -14 LUFS loudness normalization.
//   node tools/render/aroll-render.mjs [id]   (default: initial-format-v4)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { scenes, TITLE } from '../../spec/render/screenplay.mjs';
import { SLIDES } from './slides.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ID = process.argv[2] || 'initial-format-v4';
const BURN_ONLY = process.argv.includes('--burn-only');
const MOV_PATH = process.env.AROLL_MOV || join(process.env.HOME, 'Downloads/NINJAV_S001_S001_T031.MOV');
const WAV_SYNCED = process.env.AROLL_WAV || '/tmp/aroll-work/wav_synced.wav';
const CUTLIST_PATH = process.env.AROLL_CUTLIST || '/tmp/aroll-work/cutlist.json';
const RENDERS = join(ROOT, 'public/video/renders');
const WORK = join(process.env.WORK_DIR || '/tmp', `render-${ID}`);
const OUTRO_S = 3.5;
const PAUSE_S1_0 = 2.2;
const r2 = (n) => Math.round(n * 100) / 100;
const r3 = (n) => Math.round(n * 1000) / 1000;

await mkdir(WORK, { recursive: true });
await mkdir(RENDERS, { recursive: true });

const cutData = JSON.parse(await readFile(CUTLIST_PATH, 'utf8'));
const cuts = cutData.cuts;

// Group cuts by scene and insert S1[0] pauseAfter (2.2s) + S9 endHold (4s)
const sceneCuts = {};
for (const c of cuts) {
  (sceneCuts[c.scene] ||= []).push(c);
}

// Build flat audio/video timeline items from cuts + holds
// Each item: { type: 'cut'|'hold', scene, dur, src_start?, src_end?, text?, words? }
const streamItems = [];
let tGlobal = 0;
for (const s of scenes) {
  const sc = sceneCuts[s.id] || [];
  for (let i = 0; i < sc.length; i++) {
    const c = sc[i];
    streamItems.push({
      type: 'cut',
      scene: s.id,
      out_start: r3(tGlobal),
      out_end: r3(tGlobal + c.dur),
      dur: c.dur,
      src_start: c.src_start,
      src_end: c.src_end,
      text: c.text,
      words: c.words,
    });
    tGlobal += c.dur;
    if (s.id === 'S1' && i === 0) {
      streamItems.push({ type: 'hold', scene: s.id, out_start: r3(tGlobal), out_end: r3(tGlobal + PAUSE_S1_0), dur: PAUSE_S1_0 });
      tGlobal += PAUSE_S1_0;
    }
  }
  if (s.endHold) {
    streamItems.push({ type: 'hold', scene: s.id, out_start: r3(tGlobal), out_end: r3(tGlobal + s.endHold), dur: s.endHold });
    tGlobal += s.endHold;
  }
}

// Build per-scene start/end and match screenplay beats to streamItems
const norm = (str) => str.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
const timeline = [];
const cues = [];
const report = [];
let lastBullets = null;

for (const s of scenes) {
  const sItems = streamItems.filter((x) => x.scene === s.id);
  const sStart = sItems[0].out_start;
  const sEnd = sItems[sItems.length - 1].out_end;
  const sDur = r3(sEnd - sStart);
  const sCuts = sItems.filter((x) => x.type === 'cut');

  // Match each beat's `at` phrase to the best cut in sCuts (monotonically)
  let minCutIdx = 0;
  const beats = s.beats.map((b, bi) => {
    let at = 0;
    if (bi > 0 && b.atPause !== undefined) {
      const holdItem = sItems.find((x) => x.type === 'hold');
      at = holdItem ? r3(holdItem.out_start - sStart + 0.05) : 0;
    } else if (bi > 0 && b.at) {
      const phrase = norm(b.at).slice(0, 4);
      let matchedCut = null;
      for (let ci = minCutIdx; ci < sCuts.length; ci++) {
        const cw = norm(sCuts[ci].text);
        const hits = phrase.filter((w) => cw.includes(w)).length;
        if (hits >= Math.min(2, phrase.length)) {
          matchedCut = sCuts[ci];
          minCutIdx = ci;
          break;
        }
      }
      if (matchedCut) {
        // Try to find exact word start within the cut
        const firstW = phrase[0];
        const wObj = matchedCut.words.find((w) => norm(w.w)[0] === firstW);
        const rel = wObj ? Math.max(0, wObj.start - 0.12) : 0;
        at = r3(matchedCut.out_start - sStart + rel);
      } else {
        // Fallback: proportional position
        at = r3((bi / s.beats.length) * sDur);
      }
    }
    if (b.slide === 'bullets') {
      if (b.same) b = { ...lastBullets, ...b };
      else lastBullets = b;
    }
    return { ...b, at };
  });

  // Ensure monotonic beat times
  for (let bi = 1; bi < beats.length; bi++) {
    if (beats[bi].at <= beats[bi - 1].at) beats[bi].at = r3(beats[bi - 1].at + 0.5);
  }

  beats.forEach((b, bi) => {
    const end = bi < beats.length - 1 ? beats[bi + 1].at : sDur;
    timeline.push({ key: `${s.id}-${bi + 1}`, scene: s.id, beat: b, start: r3(sStart + b.at), end: r3(sStart + end) });
  });

  // Captions: 8-12 words per cue, never crossing sentence boundaries (keep word timings for word-level animation)
  for (const c of sCuts) {
    let buf = [];
    const flush = () => {
      if (!buf.length) return;
      const cueStart = r3(c.out_start + Math.max(0, buf[0].start));
      const cueEnd = r3(c.out_start + Math.min(c.dur, buf[buf.length - 1].end + 0.08));
      cues.push({
        scene: s.id,
        start: r2(cueStart),
        end: r2(cueEnd),
        text: buf.map((x) => x.w).join(' '),
        words: buf.map((x) => ({
          w: x.w,
          start: r3(c.out_start + Math.max(0, x.start)),
          end: r3(c.out_start + Math.min(c.dur, x.end + 0.05)),
        })),
      });
      buf = [];
    };
    for (const w of c.words) {
      buf.push(w);
      const endsSent = /[.?!]$/.test(w.w);
      if (buf.length >= 11 || (endsSent && buf.length >= 4)) flush();
    }
    flush();
  }

  report.push({ scene: s.id, name: s.name, layout: s.framing, onscreen: s.onscreen, start: r2(sStart), video_s: r2(sDur), audio_s: r2(sDur) });
}

timeline.push({ key: 'end', scene: 'OUTRO', beat: { slide: 'outro' }, start: r3(tGlobal), end: r3(tGlobal + OUTRO_S) });
const total = r3(tGlobal + OUTRO_S);
console.log(`Timeline: ${timeline.length} shots, ${cues.length} caption cues, total=${total.toFixed(2)}s (${(total/60).toFixed(2)} min)`);

// 1. Render slide PNGs + measure A-roll panel boxes
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ channel: 'chrome' });
const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

const voWav = join(WORK, 'vo.wav');
const rawVideo = join(WORK, 'video-no-caps.mp4');

if (!BURN_ONLY) {
  for (const item of timeline) {
    const fn = SLIDES[item.beat.slide];
    if (!fn) throw new Error(`unknown slide ${item.beat.slide}`);
    let html = fn(item.beat);
    const hasAroll = item.beat.slide === 'aroll' || item.beat.slide === 'endscreen';
    if (hasAroll) {
      // Hide the placeholder emoji & text inside the A-roll panel; shift .lower to right of panel so A-roll never covers it
      const lowerLeft = item.beat.framing === 'MCU' ? 980 : 880;
      html = html.replace('</style>', `.panel > *{visibility:hidden !important} .panel{border-style:solid !important;border-color:#1f2b4d !important;overflow:hidden !important} .lower{left:${lowerLeft}px !important;font-size:26px !important;padding:0 24px !important}</style>`);
    }
    await pg.setContent(html, { waitUntil: 'load' });
    if (hasAroll) {
      const box = await pg.locator('.panel').first().boundingBox();
      item.arollBox = {
        x: Math.round(box.x),
        y: Math.round(box.y),
        w: Math.round(box.width) & ~1,
        h: Math.round(box.height) & ~1,
      };
    }
    item.png = join(WORK, `${item.key}.png`);
    await pg.screenshot({ path: item.png });
  }
  console.log('Slides rendered.');

  // 2. Build master synced VO WAV from WAV_SYNCED + holds
  const alist = [];
  for (let i = 0; i < streamItems.length; i++) {
    const it = streamItems[i];
    const f = join(WORK, `aud-${i}.wav`);
    if (it.type === 'cut') {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(it.src_start), '-t', String(it.dur), '-i', WAV_SYNCED, '-ar', '48000', '-ac', '2', f]);
    } else {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', String(it.dur), f]);
    }
    alist.push(`file '${f}'`);
  }
  const outroWav = join(WORK, 'aud-outro.wav');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', String(OUTRO_S), outroWav]);
  alist.push(`file '${outroWav}'`);
  await writeFile(join(WORK, 'audio.txt'), alist.join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(WORK, 'audio.txt'), voWav]);
  console.log('Master audio concatenated.');

  // 3. Render each timeline shot to a 1920x1080 30fps segment
  const segFiles = [];
  for (let si = 0; si < timeline.length; si++) {
    const shot = timeline[si];
    const dur = r3(shot.end - shot.start);
    if (dur <= 0.02) continue;
    const segMp4 = join(WORK, `seg-${String(si).padStart(3, '0')}.mp4`);
    if (!shot.arollBox) {
      execFileSync('ffmpeg', [
        '-y', '-loglevel', 'error', '-loop', '1', '-framerate', '30', '-t', String(dur), '-i', shot.png,
        '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', segMp4,
      ]);
    } else {
      const subParts = [];
      for (const it of streamItems) {
        const ov0 = Math.max(shot.start, it.out_start);
        const ov1 = Math.min(shot.end, it.out_end);
        if (ov1 - ov0 <= 0.01) continue;
        if (it.type === 'cut') {
          const src0 = r3(it.src_start + (ov0 - it.out_start));
          subParts.push({ type: 'cut', src_start: src0, dur: r3(ov1 - ov0) });
        } else {
          subParts.push({ type: 'hold', dur: r3(ov1 - ov0) });
        }
      }
      const box = shot.arollBox;
      const partFiles = [];
      for (let pi = 0; pi < subParts.length; pi++) {
        const sp = subParts[pi];
        const pMp4 = join(WORK, `seg-${si}-p${pi}.mp4`);
        if (sp.type === 'cut') {
          const cropExpr = box.w > box.h ? 'crop=520:340:735:415' : 'crop=480:528:755:410';
          const fc = `[1:v]fps=30,${cropExpr},scale=${box.w}:${box.h}:flags=lanczos,chromakey=0x8be44d:0.12:0.03,despill=type=green:mix=0.55:expand=0.10[fg];[0:v][fg]overlay=${box.x}:${box.y}:shortest=1,format=yuv420p[out]`;
          execFileSync('ffmpeg', [
            '-y', '-loglevel', 'error',
            '-loop', '1', '-framerate', '30', '-t', String(sp.dur), '-i', shot.png,
            '-ss', String(sp.src_start), '-t', String(sp.dur), '-i', MOV_PATH,
            '-filter_complex', fc, '-map', '[out]',
            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', pMp4,
          ]);
        } else {
          execFileSync('ffmpeg', [
            '-y', '-loglevel', 'error', '-loop', '1', '-framerate', '30', '-t', String(sp.dur), '-i', shot.png,
            '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', pMp4,
          ]);
        }
        partFiles.push(`file '${pMp4}'`);
      }
      if (partFiles.length === 1) {
        execFileSync('mv', [join(WORK, `seg-${si}-p0.mp4`), segMp4]);
      } else {
        const pTxt = join(WORK, `seg-${si}-parts.txt`);
        await writeFile(pTxt, partFiles.join('\n'));
        execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', pTxt, '-c', 'copy', segMp4]);
      }
    }
    segFiles.push(`file '${segMp4}'`);
    if (si % 10 === 0 || si === timeline.length - 1) {
      console.log(`  rendered shot ${si + 1}/${timeline.length} (${shot.key}, ${dur.toFixed(2)}s${shot.arollBox ? ' + A-ROLL' : ''})`);
    }
  }

  await writeFile(join(WORK, 'video.txt'), segFiles.join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(WORK, 'video.txt'), '-c', 'copy', rawVideo]);
}

// 4. Burn word-by-word animated red-in-white captions + mix fal.ai music & SFX at -14 LUFS
const ts = (s) => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = (s % 60).toFixed(2).padStart(5, '0'); return `${h}:${String(m).padStart(2, '0')}:${sec}`; };
const ass = `[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Inter,48,&H000F172A,&H002626DC,&H00FFFFFF,&HFFFFFFFF,-1,0,0,0,100,100,0,0,3,16,0,2,160,160,70,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n`
  + cues.map((c) => `Dialogue: 0,${ts(c.start)},${ts(c.end)},Cap,,0,0,0,,{\\fad(80,60)}${c.text.replace(/[{}]/g, '')}`).join('\n') + '\n';
await writeFile(join(RENDERS, `${ID}.ass`), ass);

const capPg = await browser.newPage({ viewport: { width: 1920, height: 220 } });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const baseCapHtml = `<!doctype html><html><head><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:220px;background:transparent;display:flex;align-items:center;justify-content:center;padding:0 120px 24px 120px}
.pill{background:rgba(255,255,255,0.96);border-radius:20px;padding:16px 36px;box-shadow:0 10px 35px rgba(0,0,0,0.45);border:2px solid rgba(220,38,38,0.18)}
.c{font:800 44px/1.25 Inter,-apple-system,'Noto Color Emoji',sans-serif;color:#0f172a;text-align:center;display:flex;flex-wrap:wrap;justify-content:center;gap:0 13px}
.w{display:inline-block;transition:none}
.w.done{color:#334155}
.w.active{color:#dc2626;transform:scale(1.14);text-shadow:0 2px 10px rgba(220,38,38,0.28)}
</style></head><body><div id="root"></div></body></html>`;
await capPg.setContent(baseCapHtml, { waitUntil: 'load' });
const blankCap = join(WORK, 'cap-blank.png');
await capPg.screenshot({ path: blankCap, omitBackground: true });

const capConcat = [];
let tCur = 0;
let wordPngCount = 0;
for (let ci = 0; ci < cues.length; ci++) {
  const c = cues[ci];
  const ws = c.words && c.words.length ? c.words : [{ w: c.text, start: c.start, end: c.end }];
  const cStart = Math.max(tCur, c.start);
  if (cStart - tCur > 0.02) {
    capConcat.push(`file '${blankCap}'\nduration ${(cStart - tCur).toFixed(3)}`);
    tCur = cStart;
  }
  for (let wi = 0; wi < ws.length; wi++) {
    const wStart = Math.max(tCur, ws[wi].start);
    if (wi === 0 && wStart - tCur > 0.02) {
      // Hold first word slightly before it speaks if cue started early
      const html = `<div class="pill"><div class="c">${ws.map((x) => `<span class="w">${esc(x.w)}</span>`).join('')}</div></div>`;
      await capPg.evaluate((h) => { document.getElementById('root').innerHTML = h; }, html);
      const p = join(WORK, `cap-${ci}-pre.png`);
      await capPg.screenshot({ path: p, omitBackground: true });
      capConcat.push(`file '${p}'\nduration ${(wStart - tCur).toFixed(3)}`);
      tCur = wStart;
      wordPngCount++;
    }
    const nextStart = wi < ws.length - 1 ? ws[wi + 1].start : c.end;
    const wEnd = Math.max(tCur + 0.035, Math.max(ws[wi].end, nextStart));
    const html = `<div class="pill"><div class="c">${ws.map((x, idx) => `<span class="w${idx === wi ? ' active' : idx < wi ? ' done' : ''}">${esc(x.w)}</span>`).join('')}</div></div>`;
    await capPg.evaluate((h) => { document.getElementById('root').innerHTML = h; }, html);
    const wPng = join(WORK, `cap-${ci}-${wi}.png`);
    await capPg.screenshot({ path: wPng, omitBackground: true });
    capConcat.push(`file '${wPng}'\nduration ${(wEnd - tCur).toFixed(3)}`);
    tCur = wEnd;
    wordPngCount++;
  }
}
if (total - tCur > 0.02) capConcat.push(`file '${blankCap}'\nduration ${(total - tCur).toFixed(3)}`);
capConcat.push(`file '${blankCap}'`);
await browser.close();

const capTxt = join(WORK, 'captions-concat.txt');
await writeFile(capTxt, capConcat.join('\n'));
console.log(`Animated red-in-white caption PNGs rendered (${wordPngCount} word frames across ${cues.length} cues).`);

// Mix fal.ai music bed (ducked under voice) + fal.ai SFX (whoosh, pop, hit)
const MUSIC_BED = join(ROOT, 'public/video/assets/audio/music/bed.wav');
const SFX_WHOOSH = join(ROOT, 'public/video/assets/audio/sfx/whoosh.wav');
const SFX_POP = join(ROOT, 'public/video/assets/audio/sfx/pop.wav');
const SFX_HIT = join(ROOT, 'public/video/assets/audio/sfx/hit.wav');
const { existsSync } = await import('node:fs');
let mixAudio = voWav;

if (existsSync(MUSIC_BED) && existsSync(SFX_WHOOSH) && existsSync(SFX_POP) && existsSync(SFX_HIT)) {
  const sfxEvents = [];
  for (const s of report) {
    if (s.start > 0.5) sfxEvents.push({ t: Math.max(0, s.start - 0.25), file: SFX_WHOOSH, gain: 0.28, why: `cut ${s.scene}` });
  }
  for (const sh of timeline) {
    if (sh.beat.slide === 'endscreen') {
      sfxEvents.push({ t: Math.max(0, sh.start - 0.1), file: SFX_HIT, gain: 0.35, why: 'endscreen' });
    } else if (['screen', 'bullets', 'comicTrex', 'comicFails', 'matrix', 'ladder'].includes(sh.beat.slide)) {
      sfxEvents.push({ t: Math.max(0, sh.start - 0.05), file: SFX_POP, gain: 0.22, why: `${sh.key} ${sh.beat.slide}` });
    }
  }
  sfxEvents.sort((a, b) => a.t - b.t);
  const keptSfx = [];
  for (const ev of sfxEvents) {
    if (ev.t < total - 0.5 && !keptSfx.some((p) => Math.abs(p.t - ev.t) < 1.2)) keptSfx.push(ev);
  }
  // Build SFX track
  const sfxTrack = join(WORK, 'sfx-track.wav');
  const sfxInputs = ['-f', 'lavfi', '-i', `anullsrc=r=48000:cl=stereo:d=${total}`];
  const sfxFilters = [];
  keptSfx.forEach((ev, idx) => {
    sfxInputs.push('-i', ev.file);
    const ms = Math.round(ev.t * 1000);
    sfxFilters.push(`[${idx + 1}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${ev.gain},adelay=${ms}|${ms}[s${idx}]`);
  });
  const mixIns = ['[0:a]', ...keptSfx.map((_, i) => `[s${i}]`)].join('');
  sfxFilters.push(`${mixIns}amix=inputs=${keptSfx.length + 1}:normalize=0[sfx]`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...sfxInputs, '-filter_complex', sfxFilters.join(';'), '-map', '[sfx]', '-t', String(total), sfxTrack]);

  // Mix VO + ducked music bed + SFX track
  const mixedWav = join(WORK, 'vo-music-sfx.wav');
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-i', voWav,
    '-stream_loop', '-1', '-t', String(total), '-i', MUSIC_BED,
    '-i', sfxTrack,
    '-filter_complex',
    `[0:a]asplit=2[vo][vo_sc];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.14[mus];[mus][vo_sc]sidechaincompress=threshold=0.015:ratio=6:attack=25:release=350[ducked];[vo][ducked][2:a]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1[out]`,
    '-map', '[out]', '-ar', '48000', '-ac', '2', mixedWav,
  ]);
  mixAudio = mixedWav;
  console.log(`Mixed VO + fal.ai music bed + ${keptSfx.length} fal.ai SFX events at -14 LUFS.`);
}

const outMp4 = join(RENDERS, `${ID}.mp4`);
execFileSync('ffmpeg', [
  '-y', '-loglevel', 'error',
  '-i', rawVideo,
  '-f', 'concat', '-safe', '0', '-i', capTxt,
  '-i', mixAudio,
  '-filter_complex', '[0:v][1:v]overlay=0:860:shortest=1,format=yuv420p[v]',
  '-map', '[v]', '-map', '2:a',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22',
  '-c:a', 'aac', '-b:a', '160k',
  '-shortest', '-movflags', '+faststart', outMp4,
], { stdio: 'inherit' });

// 5. Reports
await writeFile(join(RENDERS, `${ID}.json`), JSON.stringify({
  render: ID,
  title: TITLE,
  script: 'spec/render/screenplay.mjs',
  voice: 'Erdem A-roll (Zoom H1n WAV + Sony ZV-1 / Ninja V5 MOV)',
  total: r2(total),
  outro_s: OUTRO_S,
  builtAt: new Date().toISOString(),
  scenes: report,
  shots: timeline.map(({ key, beat, start, end }) => ({ key, slide: beat.slide, start: r2(start), end: r2(end) })),
}, null, 1));
await writeFile(join(RENDERS, `${ID}.captions.json`), JSON.stringify({ render: ID, cues }, null, 1));

console.log(`✅ ${outMp4}`);
