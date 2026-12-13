/**
 * Derived climate terrain for زحف.
 *
 * The packed terrain byte only carries land/ocean, shoreline and a 0..30
 * magnitude. That is enough to tell plains from highland from mountain, but
 * it has no notion of desert, forest or polar ground, which are what make a
 * world map read as a world. We derive them deterministically from latitude
 * plus a cheap coherent hash of the tile position, so the simulation and the
 * renderer agree on every tile without shipping another map file.
 *
 * Keep this file free of engine imports: both the engine (mechanics) and the
 * client (baking the terrain class texture) import it.
 */

export const ZahfTerrainClass = {
  Sand: 0,
  Grass: 1,
  Forest: 2,
  Rock: 3,
  Snow: 4,
  DeepWater: 5,
  ShallowWater: 6,
} as const;

export type ZahfTerrainClassValue =
  (typeof ZahfTerrainClass)[keyof typeof ZahfTerrainClass];

/** Latitude in degrees for a tile row, 0 at the equator, 90 at a pole. */
export function zahfLatitude(y: number, height: number): number {
  return Math.abs(((y + 0.5) / height) * 180 - 90);
}

function hash(ix: number, iy: number): number {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

/** One lattice cell of the climate field, in map tiles. */
const CLIMATE_SCALE = 26;

/**
 * Coherent 0..1 field over the map, smooth value noise rather than a box
 * hash: desert and woodland then meet grass along soft, irregular borders
 * instead of visible rectangles.
 */
export function zahfNoise(x: number, y: number): number {
  const fx = x / CLIMATE_SCALE;
  const fy = y / CLIMATE_SCALE;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = smooth(fx - x0);
  const ty = smooth(fy - y0);
  const a = hash(x0, y0);
  const b = hash(x0 + 1, y0);
  const c = hash(x0, y0 + 1);
  const d = hash(x0 + 1, y0 + 1);
  const top = a + (b - a) * tx;
  const bot = c + (d - c) * tx;
  return top + (bot - top) * ty;
}

function smooth01(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

/**
 * Latitude with the same smooth noise folded in, so no climate limit is a
 * ruler-straight line across the map: the desert edge wanders by up to six
 * degrees, which produces inlets and islands instead of a border.
 */
export function zahfLatitudeWarped(
  x: number,
  y: number,
  height: number,
): number {
  const n = zahfNoise(x * 1.9 + 31, y * 1.9 + 17);
  return zahfLatitude(y, height) + (n - 0.5) * 12;
}

/** 0..1 weight of desert ground at a tile. */
export function zahfDesertWeight(
  x: number,
  y: number,
  height: number,
): number {
  const lat = zahfLatitudeWarped(x, y, height);
  const band = smooth01((lat - 9) / 6) * (1 - smooth01((lat - 30) / 6));
  const gate = smooth01((zahfNoise(x * 1.3 + 7, y * 1.3 + 3) - 0.34) / 0.2);
  return band * gate;
}

/** 0..1 weight of woodland at a tile. */
export function zahfForestWeight(
  x: number,
  y: number,
  height: number,
): number {
  const lat = zahfLatitudeWarped(x, y, height);
  const band = smooth01((lat - 30) / 6) * (1 - smooth01((lat - 56) / 6));
  const gate = smooth01((zahfNoise(x * 1.3 + 71, y * 1.3 + 29) - 0.42) / 0.2);
  return band * gate;
}

/** 0..1 weight of polar ground at a tile. */
export function zahfSnowWeight(
  x: number,
  y: number,
  height: number,
): number {
  const lat = zahfLatitudeWarped(x, y, height);
  return smooth01((lat - 64) / 6);
}

/** True where the tile is desert (mechanically slow, visually sand). */
export function zahfIsDesert(
  x: number,
  y: number,
  width: number,
  height: number,
): boolean {
  return zahfDesertWeight(x, y, height) > 0.5;
}

/** True where the tile is woodland. */
export function zahfIsForest(
  x: number,
  y: number,
  width: number,
  height: number,
): boolean {
  return zahfForestWeight(x, y, height) > 0.5;
}

export interface ZahfTerrainBlend {
  /** Dominant class. */
  a: number;
  /** Class blended in over it. */
  b: number;
  /** 0..1 weight of b. */
  t: number;
}

/**
 * Per-tile class plus a blend weight, so the renderer can fade one ground
 * type into the next over several tiles instead of stepping at a border.
 */
export function zahfTerrainBlend(
  isLand: boolean,
  magnitude: number,
  shoreline: boolean,
  x: number,
  y: number,
  width: number,
  height: number,
): ZahfTerrainBlend {
  if (!isLand) {
    const c = shoreline
      ? ZahfTerrainClass.ShallowWater
      : ZahfTerrainClass.DeepWater;
    return { a: c, b: c, t: 0 };
  }
  // zahf: polar ground is snow whatever its height, so the caps read white
  // instead of turning into grey rock.
  const polar = zahfSnowWeight(x, y, height);
  if (polar >= 0.5) {
    return {
      a: ZahfTerrainClass.Snow,
      b: polar >= 0.85 ? ZahfTerrainClass.Snow : ZahfTerrainClass.Grass,
      t: polar >= 0.85 ? 0 : 1 - polar,
    };
  }
  // zahf: rock is the top of the land range only, so ranges read as ranges
  // and ordinary ground keeps its green, sand or snow.
  // zahf: nothing is rock outright. Ranges are ground with rock showing
  // through, so no region turns into a grey field.

  const desert = zahfDesertWeight(x, y, height);
  const forest = zahfForestWeight(x, y, height);
  const snow = zahfSnowWeight(x, y, height);

  let b = ZahfTerrainClass.Grass;
  let t = 0;
  if (desert >= forest && desert >= snow) {
    b = ZahfTerrainClass.Sand;
    t = desert;
  } else if (forest >= snow) {
    b = ZahfTerrainClass.Forest;
    t = forest;
  } else {
    b = ZahfTerrainClass.Snow;
    t = snow;
  }
  // A sandy shore is sand outright.
  if (shoreline && t < 0.5) return { a: ZahfTerrainClass.Sand, b: ZahfTerrainClass.Sand, t: 0 };
  // High ground shows rock through the ground colour instead of replacing it.
  if (magnitude >= 26) {
    // A ridge gate, so high ground breaks into ranges with green between
    // them instead of turning whole regions grey.
    const ridge = smooth01((zahfNoise(x * 2.2 + 13, y * 2.2 + 57) - 0.38) / 0.3);
    const rock = smooth01((magnitude - 26) / 4) * 0.85 * (0.25 + 0.75 * ridge);
    const base = t >= 0.5 ? b : ZahfTerrainClass.Grass;
    return { a: base, b: ZahfTerrainClass.Rock, t: rock };
  }
  const a = t >= 0.5 ? b : ZahfTerrainClass.Grass;
  const other = t >= 0.5 ? ZahfTerrainClass.Grass : b;
  return { a, b: other, t: t >= 0.5 ? 1 - t : t };
}

/**
 * The render class for one tile. `magnitude` is the 0..31 terrain magnitude,
 * `shoreline` the packed shoreline bit.
 */
export function zahfTerrainClass(
  isLand: boolean,
  magnitude: number,
  shoreline: boolean,
  x: number,
  y: number,
  width: number,
  height: number,
): number {
  if (!isLand) {
    return shoreline
      ? ZahfTerrainClass.ShallowWater
      : ZahfTerrainClass.DeepWater;
  }
  if (magnitude >= 20) return ZahfTerrainClass.Rock;
  if (shoreline) return ZahfTerrainClass.Sand;
  // A desert plateau is still sand; only real rock reads grey.
  if (magnitude >= 10) {
    return zahfIsDesert(x, y, width, height)
      ? ZahfTerrainClass.Sand
      : ZahfTerrainClass.Rock;
  }
  const lat = zahfLatitude(y, height);
  if (lat >= 62) return ZahfTerrainClass.Snow;
  if (zahfIsDesert(x, y, width, height)) return ZahfTerrainClass.Sand;
  if (zahfIsForest(x, y, width, height)) return ZahfTerrainClass.Forest;
  return ZahfTerrainClass.Grass;
}

/** Decode one packed terrain byte into its class. */
export function zahfClassOfByte(
  tb: number,
  x: number,
  y: number,
  width: number,
  height: number,
): number {
  return zahfTerrainClass(
    (tb & 0x80) !== 0,
    tb & 0x1f,
    (tb & 0x40) !== 0,
    x,
    y,
    width,
    height,
  );
}
