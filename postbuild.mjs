// zahf: make the static build standalone (no server template, no third party).
import { readFileSync, writeFileSync } from "node:fs";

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
