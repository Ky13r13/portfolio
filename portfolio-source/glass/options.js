export const palettes = Object.freeze(['opal', 'glacier', 'ember', 'graphite']);
export const forms = Object.freeze(['loop', 'droplet', 'pane', 'flux', 'spectrum', 'water']);
// Display-space base, cool and warm colors. The shader linearizes them.
export const paletteColors = Object.freeze({
  opal: [.82, .81, .89, .51, .54, .81, .98, .80, .75],
  glacier: [.74, .86, .88, .32, .59, .70, .84, .96, .87],
  ember: [.94, .76, .64, .67, .36, .38, 1, .92, .66],
  graphite: [.57, .59, .62, .29, .31, .37, .82, .85, .88]
});

const defaults = Object.freeze({ palette: 'opal', form: 'loop', ior: 1.48, dispersion: 0.018, iridescence: 0, speed: 0.65, pull: 1, yaw: 0, pitch: 0, motion: 'auto', maxPixels: 360000, fieldLines: false, analyzer: Math.PI / 2, grating: 0.6 });
const limits = { ior: [1.05, 2.4], dispersion: [0, 0.08], iridescence: [0, 1], speed: [0, 2], pull: [0, 2], yaw: [-Math.PI, Math.PI], pitch: [-1, 1], maxPixels: [4096, 4194304], analyzer: [0, Math.PI], grating: [0, 1] };
const choices = { palette: palettes, form: forms, motion: ['auto', 'playing', 'paused'] };

/** A copy of every option's default, numeric range, and allowed choices, for tools and agents. */
export const schema = structuredClone({ defaults, limits, choices });

/** Curated starting points. Spread one and override: { ...presets.prism, palette: 'ember' }. */
export const presets = Object.freeze({
  prism: Object.freeze({ form: 'spectrum', palette: 'graphite', analyzer: Math.PI / 2, grating: 0.6, pull: 1.2 }),
  daylight: Object.freeze({ form: 'spectrum', palette: 'opal', analyzer: 0, grating: 0.35, speed: 0.4 }),
  pool: Object.freeze({ form: 'water', palette: 'glacier', ior: 1.5, dispersion: 0.03, iridescence: 0.6, speed: 0.8, maxPixels: 220000 }),
  ripple: Object.freeze({ form: 'flux', palette: 'glacier', pull: 1.2, iridescence: 0.85 }),
  card: Object.freeze({ form: 'pane', palette: 'opal', iridescence: 0.4, speed: 0.3 })
});

export function readOptions(patch, previous = defaults) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new TypeError('Expected a glass options object.');
  for (const [key, value] of Object.entries(patch)) {
    if (!Object.hasOwn(defaults, key)) throw new TypeError(`Unknown glass option: ${key}`);
    if (key === 'fieldLines' && typeof value !== 'boolean') throw new TypeError('fieldLines must be a boolean.');
    if (Object.hasOwn(choices, key) && !choices[key].includes(value)) throw new RangeError(`Invalid ${key}: ${value}`);
    if (Object.hasOwn(limits, key)) {
      const [min, max] = limits[key];
      if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(`${key} must be between ${min} and ${max}.`);
    }
  }
  return Object.freeze({ ...previous, ...patch });
}
