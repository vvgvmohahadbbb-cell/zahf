// zahf: make the static build standalone (no server template, no third party).
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";

const file = "static/index.html";
let html = readFileSync(file, "utf8");
const subs = {
  manifestHref: "/manifest.webmanifest",
  faviconHref: "/zahf-icon.svg",
  appleTouchIconHref: "/zahf-icon.svg",
  cdnBase: "",
  gameEnv: "production",
  gitCommit: "zahf",
  assetManifest: "{}",
  jwtAudience: "",
  turnstileSiteKey: "",
  backgroundImageUrl: "none",
  desktopLogoImageUrl: "none",
  mobileLogoImageUrl: "none",
  RAW: ["cdnBase", "backgroundImageUrl", "desktopLogoImageUrl", "mobileLogoImageUrl"],
};
for (const [k, v] of Object.entries(subs)) {
  const needQuotes = !["assetManifest", "backgroundImageUrl", "desktopLogoImageUrl", "mobileLogoImageUrl"].includes(k);
  const val = needQuotes ? JSON.stringify(v) : v;
  html = html.replaceAll(`<%- ${k} %>`, val);
}
html = html.replace(/<%-[^%]*%>/g, '""');
// The asset manifest maps logical paths (maps/world/map4x.bin) to hashed
// files. Without it every asset 404s, so inline the generated one.
try {
  const am = JSON.parse(readFileSync("static/asset-manifest.json", "utf8"));
  html = html.replace(/assetManifest:\s*"?\{\}"?/, `assetManifest: ${JSON.stringify(am)}`);
  html = html.replace(/gitCommit:\s*"zahf",/, `gitCommit: "zahf",\n        assetManifest: ${JSON.stringify(am)},`);
} catch (e) {
  console.warn("postbuild: no asset manifest", e.message);
}
writeFileSync(file, html);
console.log("postbuild: static/index.html made standalone");

// vite injects cdnBase-prefixed hrefs; with an empty cdnBase that leaves a
// stray pair of quotes. Collapse it.
{
  let h = readFileSync(file, "utf8");
  h = h.replaceAll('""/', '"/').replaceAll('"""', '"');
  writeFileSync(file, h);
}

// GitHub Pages serves this repo from /zahf/, so every absolute asset path the
// build emits has to carry that prefix.
{
  const BASE = "/zahf";

  const fix = (t) =>
    t.replaceAll('"/_assets/', `"${BASE}/_assets/`)
     .replaceAll("url(/_assets/", `url(${BASE}/_assets/`)
     .replaceAll("url(/fonts/", `url(${BASE}/fonts/`);
  let h = readFileSync(file, "utf8");
  writeFileSync(file, fix(h));
  const amPath = "static/asset-manifest.json";
  writeFileSync(amPath, fix(readFileSync(amPath, "utf8")));
  const dir = "static/assets";
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".css")) continue;
    const p = path.join(dir, f);
    writeFileSync(p, fix(readFileSync(p, "utf8")));
  }
  console.log("postbuild: asset paths prefixed for /zahf/");
}

// Our own root assets: the Arabic font and the skin frames. They live in
// resources/ (served at the site root in dev) so the build has to copy them in.
import { cpSync, mkdirSync, existsSync } from "node:fs";
// fonts keep their /fonts/ path; the skin frames sit at the site root so
// url("/zahf/<name>.svg") resolves once the base path is applied.
{
  const from = path.join("resources", "fonts");
  if (existsSync(from)) {
    mkdirSync(path.join("static", "fonts"), { recursive: true });
    cpSync(from, path.join("static", "fonts"), { recursive: true });
  }
  const skin = path.join("resources", "zahf");
  if (existsSync(skin)) {
    // Frames sit at the site root (url("/zahf/<name>.svg")); the terrain
    // tiles keep their folder (url("/zahf/tiles/<name>.png")).
    for (const f of readdirSync(skin, { withFileTypes: true })) {
      cpSync(
        path.join(skin, f.name),
        path.join("static", f.name),
        { recursive: f.isDirectory() },
      );
    }
  }
  console.log("postbuild: copied fonts and skin frames");
}
