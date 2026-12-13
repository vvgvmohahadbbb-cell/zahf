#version 300 es
precision highp float;

// Flat colour per tile (zoom-out read) and the derived terrain class.
uniform sampler2D uTerrain;
uniform sampler2D uClass;
// Six seamless ground tiles: sand, grass, forest, rock, snow, water.
uniform highp sampler2DArray uTiles;
// 0 until the tile images have uploaded.
uniform float uTilesReady;

in vec2 vUV;
out vec4 fragColor;

// Map tiles covered by one texture repeat, per class. Bigger spans for
// mountains and open water so the pattern does not look like wallpaper.
float spanFor(int layer) {
  if (layer == 0) return 58.0; // sand
  if (layer == 2) return 46.0; // forest
  if (layer == 3) return 64.0; // rock
  if (layer == 4) return 56.0; // snow
  if (layer == 5) return 96.0; // deep water
  if (layer == 6) return 84.0; // shallow water
  return 44.0;                 // grass
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 base = texture(uTerrain, vUV);
  vec3 cls = texture(uClass, vUV).rgb;
  int layer = int(cls.r * 255.0 + 0.5);
  int layerB = int(cls.b * 255.0 + 0.5);
  float blend = cls.g;
  float span = spanFor(layer);

  vec2 ground = vUV * vec2(float(MAP_W), float(MAP_H));
  vec2 tileUV = ground / span;

  // How much ground one screen pixel covers, in map tiles: drives both the
  // hardware mip choice and our own fade to the flat colour at world zoom.
  vec2 groundPerPx = fwidth(tileUV) * span;
  float tilesPerPx = max(groundPerPx.x, groundPerPx.y);
  float strength = 0.88 * (1.0 - smoothstep(0.30, 1.05, tilesPerPx));

  // A smooth domain warp, in world space, breaks the repeat alignment
  // without introducing patches: neighbouring repeats slide past each other
  // instead of stacking into a visible grid.
  vec2 warp = vec2(
    sin(ground.x * 0.021 + ground.y * 0.013),
    cos(ground.y * 0.019 - ground.x * 0.011)
  ) * 0.62;
  vec2 uvA = tileUV + warp;
  vec2 uvB = tileUV * 0.73 + warp.yx * 1.37;

  vec3 tA = mix(
    texture(uTiles, vec3(uvA, float(layer))).rgb,
    texture(uTiles, vec3(uvA, float(layerB))).rgb,
    blend
  );
  vec3 tB = mix(
    texture(uTiles, vec3(uvB, float(layer))).rgb,
    texture(uTiles, vec3(uvB, float(layerB))).rgb,
    blend
  );

  // Per-pixel dither on the mix so the join between the two scales has no
  // visible edge; it is stable in world space, so it does not crawl on pan.
  float dith = hash12(ground * 0.37);
  vec3 tex = mix(tA, tB, 0.35 + 0.3 * dith);

  // Water stays calmer than land and drops most of its texture: a legible
  // wave grid on the sea is what makes a map look tiled.
  if (layer == 5) strength *= 0.30;
  else if (layer == 6) strength *= 0.42;

  strength *= uTilesReady;

  fragColor = vec4(mix(base.rgb, tex, strength), base.a);
}
