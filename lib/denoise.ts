export const SIZE = 16;
export const STEPS = 30;

const VALUES = SIZE * SIZE * 4;

/** Seeded Gaussian noise, so the picture dissolves the same way every time. */
export function makeNoise(seed = 20261211): Float32Array {
  let state = seed;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state + 1) / 4294967297;
  };
  return Float32Array.from(
    { length: VALUES },
    () => Math.sqrt(-2 * Math.log(next())) * Math.cos(2 * Math.PI * next()),
  );
}

/**
 * Atlas learns a straight line from noise to a finished sprite (rectified
 * flow). This walks a finished sprite back along that line. It replays the
 * idea in the browser and does not run the model.
 */
export function frameAt(
  step: number,
  pixels: Uint8Array,
  noise: Float32Array,
  out: ImageData,
) {
  const t = 1 - step / STEPS;
  for (let i = 0; i < VALUES; i++) {
    const alpha = pixels[i - (i % 4) + 3];
    const clean = i % 4 < 3 && alpha === 0 ? -1 : pixels[i] / 127.5 - 1;
    out.data[i] = ((1 - t) * clean + t * noise[i] + 1) * 127.5;
  }
}
