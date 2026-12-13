/**
 * Terrain tile atlas for زحف.
 *
 * Six seamless 512px tiles (sand, grass, forest, rock, snow, water) drawn for
 * us in our own palette. They live in a TEXTURE_2D_ARRAY so each layer keeps
 * its own repeat wrap, hardware mipmaps and anisotropy: the ground stays
 * sharp when zoomed in and averages to its flat colour when zoomed out,
 * without a per-frame cost on a phone.
 */

export const ZAHF_TILE_NAMES = [
  "sand",
  "grass",
  "forest",
  "rock",
  "snow",
  "water",
] as const;

/** Flat colour per terrain class, used for the zoomed-out read. */
export const ZAHF_CLASS_COLORS: readonly (readonly [number, number, number])[] =
  [
    [0xe7, 0xd3, 0xa6], // sand
    [0xa9, 0xb5, 0x73], // grass
    [0x4f, 0x65, 0x49], // forest
    [0x85, 0x86, 0x7e], // rock
    [0xe7, 0xef, 0xee], // snow
    [0x12, 0x3b, 0x3b], // deep water
    [0x2a, 0x5f, 0x5e], // shallow water
  ];

/** How many map tiles one texture repeat spans, per class. */
export const ZAHF_TILE_SPANS = [34, 28, 30, 40, 34, 60, 52];

export const ZAHF_TILE_PX = 512;

export interface TileArrayTexture {
  tex: WebGLTexture;
  /** Resolves once every layer has been uploaded and mipmapped. */
  ready: Promise<void>;
}

function tileUrl(name: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/$/, "")}/tiles/${name}.png`;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`tile failed: ${url}`));
    img.src = url;
  });
}

export function createTileArrayTexture(
  gl: WebGL2RenderingContext,
): TileArrayTexture {
  const layers = ZAHF_TILE_NAMES.length;
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(
    gl.TEXTURE_2D_ARRAY,
    gl.TEXTURE_MAG_FILTER,
    gl.LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);

  // Allocate all layers up front (contents undefined until the images land;
  // the shader ignores the atlas until `ready` resolves).
  gl.texImage3D(
    gl.TEXTURE_2D_ARRAY,
    0,
    gl.RGBA8,
    ZAHF_TILE_PX,
    ZAHF_TILE_PX,
    layers,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );

  const ready = (async () => {
    const images = await Promise.all(
      ZAHF_TILE_NAMES.map((n) => loadImage(tileUrl(n))),
    );
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    for (let i = 0; i < images.length; i++) {
      // texSubImage3D uploads one layer; the array was sized by the
      // placeholder above, so no re-allocation happens here.
      gl.texSubImage3D(
        gl.TEXTURE_2D_ARRAY,
        0,
        0,
        0,
        i,
        ZAHF_TILE_PX,
        ZAHF_TILE_PX,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        images[i],
      );
    }
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    if (aniso) {
      const max = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      gl.texParameterf(
        gl.TEXTURE_2D_ARRAY,
        aniso.TEXTURE_MAX_ANISOTROPY_EXT,
        Math.min(4, max),
      );
    }
  })();

  return { tex, ready };
}
