/**
 * TerrainPass — renders the terrain map as a textured quad.
 *
 * Two textures describe the map: a flat colour per tile (what the map reads
 * as when zoomed out) and a derived terrain class per tile (sand, grass,
 * forest, rock, snow, deep and shallow water). A third, a TEXTURE_2D_ARRAY
 * of six seamless ground tiles, is layered on top at a fixed world scale and
 * faded out as the camera pulls back, so the ground reads as colour zones at
 * world zoom and as real ground up close. The fade is driven by screen-space
 * derivatives in the shader, so it costs nothing per frame on a phone.
 *
 * Incremental updates flow through applyTerrainRects() so water-nuke
 * conversions (land → water) are reflected live in both textures.
 */

import {
  zahfTerrainBlend,
  ZahfTerrainClass,
} from "@openfront/engine-lib/game/TerrainClimate";
import type { TerrainRect } from "../../types";
import terrainFragSrc from "../shaders/terrain/terrain.frag.glsl?raw";
import terrainVertSrc from "../shaders/terrain/terrain.vert.glsl?raw";
import { TerrainColorOverrides } from "../utils/ColorUtils";
import {
  createMapQuad,
  createProgram,
  createTexture2D,
  shaderSrc,
} from "../utils/GlUtils";
import {
  createTileArrayTexture,
  ZAHF_CLASS_COLORS,
} from "../../../zahf/terrainTiles";

// Relief: rock and highland get a little brighter with height so a range
// still shows structure in the flat, zoomed-out colour.
function shade(classId: number, magnitude: number): [number, number, number] {
  const base = ZAHF_CLASS_COLORS[classId] ?? ZAHF_CLASS_COLORS[1];
  if (classId === ZahfTerrainClass.Rock) {
    const lift = Math.min(26, magnitude * 1.2);
    return [
      Math.min(255, base[0] + lift),
      Math.min(255, base[1] + lift),
      Math.min(255, base[2] + lift),
    ];
  }
  return [base[0], base[1], base[2]];
}

export class TerrainPass {
  private program: WebGLProgram;
  private tex: WebGLTexture;
  private classTex: WebGLTexture;
  private tiles: WebGLTexture;
  private tilesReady = 0;
  private vao: WebGLVertexArrayObject;
  private uCamera: WebGLUniformLocation;
  private uTerrain: WebGLUniformLocation;
  private uClass: WebGLUniformLocation;
  private uTiles: WebGLUniformLocation;
  private uTilesReady: WebGLUniformLocation;
  private mapW: number;
  private mapH: number;
  private terrainColors: TerrainColorOverrides | undefined;
  private rgbaScratch = new Uint8Array(0);
  private classScratch = new Uint8Array(0);

  constructor(
    private gl: WebGL2RenderingContext,
    private terrainSource: () => Uint8Array,
    terrainBytes: Uint8Array,
    mapW: number,
    mapH: number,
    terrainColors?: TerrainColorOverrides,
  ) {
    this.mapW = mapW;
    this.mapH = mapH;
    this.terrainColors = terrainColors;
    this.program = createProgram(
      gl,
      shaderSrc(terrainVertSrc, { MAP_W: mapW, MAP_H: mapH }),
      shaderSrc(terrainFragSrc, { MAP_W: mapW, MAP_H: mapH }),
      "TerrainPass",
    );
    this.uCamera = gl.getUniformLocation(this.program, "uCamera")!;
    this.uTerrain = gl.getUniformLocation(this.program, "uTerrain")!;
    this.uClass = gl.getUniformLocation(this.program, "uClass")!;
    this.uTiles = gl.getUniformLocation(this.program, "uTiles")!;
    this.uTilesReady = gl.getUniformLocation(this.program, "uTilesReady")!;

    const classes = this.buildClasses(terrainBytes, 0, 0, mapW, mapH, null);

    this.tex = createTexture2D(gl, {
      width: mapW,
      height: mapH,
      internalFormat: gl.RGBA8,
      format: gl.RGBA,
      type: gl.UNSIGNED_BYTE,
      data: this.buildColors(terrainBytes, classes, mapW, mapH),
      // Linear on the colour map only: class boundaries then fade over a
      // tile instead of stepping, while the class texture stays exact.
      filter: gl.LINEAR,
    });

    this.classTex = createTexture2D(gl, {
      width: mapW,
      height: mapH,
      internalFormat: gl.RGBA8,
      format: gl.RGBA,
      type: gl.UNSIGNED_BYTE,
      data: classes,
      filter: gl.NEAREST,
    });

    const atlas = createTileArrayTexture(gl);
    this.tiles = atlas.tex;
    void atlas.ready.then(() => {
      this.tilesReady = 1;
    });

    this.vao = createMapQuad(gl, mapW, mapH);
  }

  /**
   * Build the class texture for a region: R = dominant class, G = weight of
   * the second class, B = the second class. `target` null means a fresh
   * full-map array; otherwise the region is written into `target`
   * (full-map stride) at (x0, y0).
   */
  private buildClasses(
    terrainBytes: Uint8Array,
    x0: number,
    y0: number,
    w: number,
    h: number,
    target: Uint8Array | null,
  ): Uint8Array {
    const out = target ?? new Uint8Array(this.mapW * this.mapH * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const mx = x0 + x;
        const my = y0 + y;
        const tb = terrainBytes[y * w + x];
        const blend = zahfTerrainBlend(
          (tb & 0x80) !== 0,
          tb & 0x1f,
          (tb & 0x40) !== 0,
          mx,
          my,
          this.mapW,
          this.mapH,
        );
        const o = (my * this.mapW + mx) * 4;
        out[o] = blend.a;
        out[o + 1] = Math.round(blend.t * 255);
        out[o + 2] = blend.b;
        out[o + 3] = 255;
      }
    }
    return out;
  }

  /** Flat RGBA colours for the whole map from the class texture. */
  private buildColors(
    terrainBytes: Uint8Array,
    classes: Uint8Array,
    w: number,
    h: number,
  ): Uint8Array {
    const pixels = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const a = classes[i * 4];
      const t = classes[i * 4 + 1] / 255;
      const b = classes[i * 4 + 2];
      const ca = shade(a, terrainBytes[i] & 0x1f);
      const cb = shade(b, terrainBytes[i] & 0x1f);
      pixels[i * 4] = ca[0] + (cb[0] - ca[0]) * t;
      pixels[i * 4 + 1] = ca[1] + (cb[1] - ca[1]) * t;
      pixels[i * 4 + 2] = ca[2] + (cb[2] - ca[2]) * t;
      pixels[i * 4 + 3] = 255;
    }
    return pixels;
  }

  /**
   * Re-bake from the current terrain bytes. Called when terrain colours are
   * changed in graphics settings; the palette itself is fixed for our skin,
   * so this just refreshes both textures.
   */
  setTerrainColors(terrainColors?: TerrainColorOverrides): void {
    this.terrainColors = terrainColors;
    const gl = this.gl;
    const bytes = this.terrainSource();
    const classes = this.buildClasses(
      bytes,
      0,
      0,
      this.mapW,
      this.mapH,
      null,
    );
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      0,
      0,
      this.mapW,
      this.mapH,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      this.buildColors(bytes, classes, this.mapW, this.mapH),
    );
    gl.bindTexture(gl.TEXTURE_2D, this.classTex);
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      0,
      0,
      this.mapW,
      this.mapH,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      classes,
    );
  }

  /**
   * Update terrain regions in-place (e.g. land→water from a water nuke).
   * Each rect's terrain bytes are stored row-major, concatenated in `bytes`
   * in rect order.
   */
  applyTerrainRects(rects: readonly TerrainRect[], bytes: Uint8Array): void {
    if (rects.length === 0) return;
    const gl = this.gl;
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    let offset = 0;
    for (const r of rects) {
      const count = r.w * r.h;
      if (this.rgbaScratch.length < count * 4) {
        this.rgbaScratch = new Uint8Array(count * 4);
      }
      if (this.classScratch.length < count * 4) {
        this.classScratch = new Uint8Array(count * 4);
      }
      for (let i = 0; i < count; i++) {
        const tb = bytes[offset + i];
        const x = i % r.w;
        const y = (i / r.w) | 0;
        const blend = zahfTerrainBlend(
          (tb & 0x80) !== 0,
          tb & 0x1f,
          (tb & 0x40) !== 0,
          r.x + x,
          r.y + y,
          this.mapW,
          this.mapH,
        );
        this.classScratch[i * 4] = blend.a;
        this.classScratch[i * 4 + 1] = Math.round(blend.t * 255);
        this.classScratch[i * 4 + 2] = blend.b;
        this.classScratch[i * 4 + 3] = 255;
        const ca = shade(blend.a, tb & 0x1f);
        const cb = shade(blend.b, tb & 0x1f);
        this.rgbaScratch[i * 4] = ca[0] + (cb[0] - ca[0]) * blend.t;
        this.rgbaScratch[i * 4 + 1] = ca[1] + (cb[1] - ca[1]) * blend.t;
        this.rgbaScratch[i * 4 + 2] = ca[2] + (cb[2] - ca[2]) * blend.t;
        this.rgbaScratch[i * 4 + 3] = 255;
      }
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        r.x,
        r.y,
        r.w,
        r.h,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        this.rgbaScratch,
        0,
      );
      gl.bindTexture(gl.TEXTURE_2D, this.classTex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        r.x,
        r.y,
        r.w,
        r.h,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        this.classScratch,
        0,
      );
      offset += count;
    }
  }

  /** Render the terrain. Call with depth test disabled, no blending. */
  draw(cameraMatrix: Float32Array): void {
    const gl = this.gl;
    gl.useProgram(this.program);
    gl.uniformMatrix3fv(this.uCamera, false, cameraMatrix);
    gl.uniform1f(this.uTilesReady, this.tilesReady);
    gl.uniform1i(this.uTerrain, 0);
    gl.uniform1i(this.uTiles, 1);
    gl.uniform1i(this.uClass, 2);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tiles);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.classTex);
    gl.activeTexture(gl.TEXTURE0);

    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  dispose(): void {
    const gl = this.gl;
    gl.deleteProgram(this.program);
    gl.deleteTexture(this.tex);
    gl.deleteTexture(this.classTex);
    gl.deleteTexture(this.tiles);
  }
}
