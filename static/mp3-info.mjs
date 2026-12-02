// The submission encoder emits MPEG-2 Layer III, mono, 24 kHz, without tags.
// Validate complete frame boundaries before trusting duration or decoding audio.
export function mp3Info(bytes) {
  const rates = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
  let offset = 0, frames = 0;
  while (offset + 4 <= bytes.length) {
    const a = bytes[offset], b = bytes[offset + 1], c = bytes[offset + 2], d = bytes[offset + 3];
    const bitrate = rates[c >>> 4];
    if (a !== 255 || (b & 0xfe) !== 0xf2 || ((c >>> 2) & 3) !== 1 || (d >>> 6) !== 3 || !bitrate) return null;
    const length = Math.floor(72000 * bitrate / 24000) + ((c >>> 1) & 1);
    if (offset + length > bytes.length) return null;
    offset += length; frames++;
  }
  return frames && offset === bytes.length ? { rate: 24000, duration: frames * 576 / 24000 } : null;
}
