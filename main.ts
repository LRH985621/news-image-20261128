// World news of Saturday 28 November 2026, in one image (Node 22, standard library only).
// The image is the entry.png beside this file; the program copies it to /output/entry.png.
// Before copying it checks entry.png exists and starts with the PNG magic bytes, and
// after copying it verifies the output byte-for-byte (sha256) before reporting the
// output path, byte count and hash. The gate takes a whole PNG or JPEG of at most 1 MiB
// and 1024 by 1024 pixels, and the judge sees exactly the bytes copied. The program
// makes no network requests.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const entryUrl = new URL('./entry.png', import.meta.url);

/** Print `message` on stderr and exit non-zero. */
function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Input validation: entry.png must exist next to this file and start with the
// PNG magic bytes, so a missing or wrong-format file fails loudly instead of
// silently producing a bad or empty output.
if (!existsSync(entryUrl)) fail('entry.png is missing next to main.ts');
const src = readFileSync(entryUrl);
if (src.length < PNG_MAGIC.length || !PNG_MAGIC.every((v, i) => src[i] === v)) fail('entry.png is not a PNG (bad magic bytes)');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
copyFileSync(entryUrl, outPath);

// Verify the copy byte-for-byte: the output's sha256 and length must match the
// source, otherwise the entry the judge sees is not the entry in this repo.
const sha256 = (bytes: Buffer): string => createHash('sha256').update(bytes).digest('hex');
const out = readFileSync(outPath);
const srcHash = sha256(src);
const outHash = sha256(out);
if (out.length !== src.length || outHash !== srcHash) fail('output does not match entry.png after copy');
console.log(`output: ${outPath}`);
console.log(`bytes: ${out.length}`);
console.log(`sha256: ${outHash.slice(0, 12)}`);

// The gate's limits (from the competition rules). The gate refuses a picture past
// them, not this program, which copies it either way; it names on stderr each limit
// entry.png is past, so a local run shows it before you submit.
for (const line of pictureRefusals(entryUrl, { max_bytes: 1048576, max_width: 1024, max_height: 1024 })) console.error(line);

/**
 * Each gate limit the picture at `file` is past, one line each, under a line naming it:
 * its bytes (`picture cap:`), its pixel size from the PNG's IHDR or the JPEG's frame
 * header, or no PNG or JPEG at all (`picture:`); none when it is within them. The gate
 * checks the whole file besides (every PNG chunk, the JPEG's segments), so passing here
 * is no promise; it reads at most the file's first 4 MiB.
 */
function pictureRefusals(file: URL, limits: { max_bytes: number; max_width: number; max_height: number }): string[] {
  const n = (v: number): string => v.toLocaleString('en-US');
  const fd = openSync(file, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const name = file.pathname.slice(file.pathname.lastIndexOf('/') + 1);
  const size = pictureSize(head);
  const found: string[] = [];
  if (bytes > limits.max_bytes) found.push(`picture cap: ${name} is ${n(bytes)} bytes (max ${n(limits.max_bytes)})`);
  if (size === null) found.push(`picture: ${name} is neither a PNG nor a JPEG whose size can be read (by its first bytes, whatever its name says)`);
  else if (size.width > limits.max_width || size.height > limits.max_height) found.push(`picture cap: ${name} is ${size.width}x${size.height} pixels (max ${limits.max_width}x${limits.max_height})`);
  else if (size.width < 1 || size.height < 1) found.push(`picture cap: ${name} is ${size.width}x${size.height} pixels (min 1x1)`);
  if (found.length === 0) return [];
  const facts = size === null ? `${n(bytes)} bytes` : `${n(bytes)} bytes, ${size.width}x${size.height} pixels`;
  return [`main.ts: copied ${name} (${facts}), but the gate refuses it (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`, ...found.map((line) => `  ${line}`)];
}

/** A PNG's or a JPEG's width and height in pixels from its first bytes, or null when they are neither. */
function pictureSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && png.every((v, i) => b[i] === v) && String.fromCharCode(...b.subarray(12, 16)) === 'IHDR') return { width: u32(16), height: u32(20) };
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  // A JPEG: its segments walked to the first frame header (SOF0 to SOF15 but DHT, JPG and DAC).
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const m = b[at + 1]!;
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { width: u16(at + 7), height: u16(at + 5) };
    else if (m === 0xd9 || m === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
