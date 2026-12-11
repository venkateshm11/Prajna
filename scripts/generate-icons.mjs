import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createPng(size, maskable = false) {
  const width = size;
  const height = size;
  const raw = Buffer.alloc(height * (1 + width * 4));
  const pad = maskable ? Math.floor(size * 0.14) : Math.floor(size * 0.08);

  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0; // filter type 0
    for (let x = 0; x < width; x++) {
      const px = rowStart + 1 + x * 4;
      // Background: #1e48e8
      let r = 0x1e;
      let g = 0x48;
      let b = 0xe8;
      const a = 255;

      // Inner card: #fcfbf8
      const inCard =
        x >= pad + size * 0.12 &&
        x <= size - pad - size * 0.12 &&
        y >= pad + size * 0.1 &&
        y <= size - pad - size * 0.1;

      if (inCard) {
        r = 0xfc;
        g = 0xfb;
        b = 0xf8;

        // Horizontal lines in #1e48e8
        const relX = (x - size * 0.25) / (size * 0.5);
        const relY = y / size;
        const line1 = relY > 0.31 && relY < 0.37 && relX > 0.05 && relX < 0.95;
        const line2 = relY > 0.44 && relY < 0.5 && relX > 0.05 && relX < 0.95;
        const line3 = relY > 0.57 && relY < 0.63 && relX > 0.05 && relX < 0.6;
        if (line1 || line2 || line3) {
          r = 0x1e;
          g = 0x48;
          b = 0xe8;
        }
        // Accent dot in #f59e0b
        const dx = x - size * 0.63;
        const dy = y - size * 0.68;
        if (dx * dx + dy * dy <= Math.pow(size * 0.065, 2)) {
          r = 0xf5;
          g = 0x9e;
          b = 0x0b;
        }
      }

      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

const outDir = path.resolve('public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), createPng(192, false));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), createPng(512, false));
fs.writeFileSync(path.join(outDir, 'maskable-512.png'), createPng(512, true));
console.log('Generated PWA PNG icons in public/icons');
