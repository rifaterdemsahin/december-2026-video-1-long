#!/usr/bin/env node
// Generate background music bed + sound effects (whoosh, pop, hit) via fal.ai early on for initial renders.
//   FAL_KEY=… node tools/fal/music-and-sfx.mjs [--dry-run]
// The key comes from the environment only (Key Vault FAL-API-KEY); never write it to a file.
import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const MUSIC_DIR = join(ROOT, 'public/video/assets/audio/music');
const SFX_DIR = join(ROOT, 'public/video/assets/audio/sfx');
const DRY = process.argv.includes('--dry-run');
const CAP_USD = 2.0;

const ITEMS = [
  {
    id: 'music-bed',
    model: 'cassetteai/music-generator',
    out: join(MUSIC_DIR, 'bed.wav'),
    prompt: 'Minimal warm ambient electronic background music for a technical YouTube explainer, soft muted Rhodes synth pads, subtle gentle pulse, no vocals, no harsh drums, clean mix, 96 BPM',
    duration: 120,
    estUsd: 0.05,
  },
  {
    id: 'sfx-whoosh',
    model: 'cassetteai/sound-effects-generator',
    out: join(SFX_DIR, 'whoosh.wav'),
    prompt: 'Subtle clean soft air whoosh transition sound effect for video editing, gentle and modern',
    duration: 2,
    estUsd: 0.02,
  },
  {
    id: 'sfx-pop',
    model: 'cassetteai/sound-effects-generator',
    out: join(SFX_DIR, 'pop.wav'),
    prompt: 'Crisp soft modern UI pop notification click sound effect, clean and subtle',
    duration: 1,
    estUsd: 0.02,
  },
  {
    id: 'sfx-hit',
    model: 'cassetteai/sound-effects-generator',
    out: join(SFX_DIR, 'hit.wav'),
    prompt: 'Soft warm cinematic synth chime resolve hit for video end card, gentle sub tail',
    duration: 2,
    estUsd: 0.02,
  },
];

const todo = ITEMS.filter((x) => !existsSync(x.out));
const estTotal = Math.round(todo.reduce((s, x) => s + x.estUsd, 0) * 100) / 100;
console.log(`${todo.length} audio asset(s) to generate (${todo.map((x) => x.id).join(', ') || 'none'}), est ≈ $${estTotal}`);
if (estTotal > CAP_USD) { console.error(`over $${CAP_USD} cap`); process.exit(1); }
if (DRY || !todo.length) process.exit(0);

const KEY = process.env.FAL_KEY;
if (!KEY) { console.error('FAL_KEY is not set'); process.exit(1); }

await mkdir(MUSIC_DIR, { recursive: true });
await mkdir(SFX_DIR, { recursive: true });

const manifest = JSON.parse(await readFile(join(SFX_DIR, 'manifest.json'), 'utf8').catch(() => '{"items":{}}'));

for (const item of todo) {
  const r = await fetch(`https://fal.run/${item.model}`, {
    method: 'POST',
    headers: { Authorization: `Key ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: item.prompt, duration: item.duration }),
  });
  if (!r.ok) {
    console.error(`${item.id}: fal ${r.status} ${(await r.text()).slice(0, 300)}`);
    process.exit(1);
  }
  const j = await r.json();
  const url = j.audio_file?.url || j.audio?.url;
  if (!url) { console.error(`${item.id}: missing audio url in response`); process.exit(1); }
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  await writeFile(item.out, buf);
  manifest.items[item.id] = { model: item.model, duration: item.duration, bytes: buf.length, file: item.out.replace(ROOT + '/', '') };
  console.log(`✓ ${item.id} (${Math.round(buf.length / 1024)} KB)`);
}

await writeFile(join(SFX_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
