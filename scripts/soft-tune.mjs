import fs from "fs";

const rate = 44100;
const seconds = 54;
const n = rate * seconds;
const data = new Float64Array(n);

const C4 = 261.63;
const D4 = 293.66;
const E4 = 329.63;
const F4 = 349.23;
const G4 = 392.0;
const A4 = 440.0;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const G5 = 783.99;

function tone(start, freq, length, amp) {
  const i0 = Math.floor(start * rate);
  const count = Math.floor(length * rate);
  for (let i = 0; i < count && i0 + i < n; i++) {
    const t = i / rate;
    const env = Math.sin(Math.min(1, t / 0.03) * Math.PI * 0.5) * Math.exp(-t * 1.6);
    const s =
      Math.sin(2 * Math.PI * freq * t) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.16 +
      Math.sin(2 * Math.PI * freq * 3 * t) * 0.04;
    data[i0 + i] += s * env * amp;
  }
}

const beat = 0.72;
const phrase = [
  [E5, 1],
  [E5, 1],
  [G5, 2],
  [E5, 1],
  [E5, 1],
  [G5, 2],
  [E5, 1],
  [G5, 1],
  [C5, 1.5],
  [Bnote(), 0.5],
  [A4, 1],
  [F4, 1],
  [D4, 2],
  [D5, 1],
  [D5, 1],
  [F5(), 2],
  [D5, 1],
  [D5, 1],
  [F5(), 2],
  [D5, 1],
  [F5(), 1],
  [B4(), 1.5],
  [A4, 0.5],
  [G4, 1],
  [E4, 1],
  [C4, 2],
];

function Bnote() {
  return 493.88;
}
function F5() {
  return 698.46;
}
function B4() {
  return 493.88;
}

let cursor = 0.6;
const tune = [];
while (cursor < seconds - 2) {
  for (const [freq, beats] of phrase) {
    tune.push([cursor, freq, beats * beat * 0.92]);
    cursor += beats * beat;
    if (cursor > seconds - 1.5) break;
  }
  cursor += beat;
}

for (const [start, freq, length] of tune) tone(start, freq, length, 0.22);

const bass = [C4 / 2, G4 / 2, A4 / 2, E4 / 2];
for (let i = 0; i < 18; i++) {
  tone(0.6 + i * beat * 4, bass[i % bass.length], beat * 1.6, 0.08);
}

let peak = 0;
for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(data[i]));
const gain = peak > 0 ? 0.28 / peak : 0;

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + n * 2, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(rate, 24);
header.writeUInt32LE(rate * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(n * 2, 40);

const pcm = Buffer.alloc(n * 2);
for (let i = 0; i < n; i++) {
  const fade = Math.min(1, i / (rate * 1.2), (n - i) / (rate * 2));
  const v = Math.max(-1, Math.min(1, data[i] * gain * fade));
  pcm.writeInt16LE((v * 32767) | 0, i * 2);
}
fs.writeFileSync("/tmp/soft-tune.wav", Buffer.concat([header, pcm]));
console.log("wrote", n, "peak", peak.toFixed(3));
