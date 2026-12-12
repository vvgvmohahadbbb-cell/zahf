# زحف — state and next steps

## Where it stands
- Fork of OpenFrontIO at a29e33d6, branch `zahf`, commit "zahf: static single-player build…".
- Runs from static files with no backend: `docs/` (18 MB) is the built site, serve it with any
  static server (`python3 -m http.server --directory docs`). Verified: boots, map loads, player
  spawns, sim ticks, bots expand.
- Build pipeline: `npx vite build` (writes `static/`), then `node postbuild.mjs` (inlines the asset
  manifest, fixes cdnBase quoting), then copy the trimmed subset into `docs/`.
  Trim recipe used: index.html + asset-manifest.json + assets/ + `_assets/{fonts,atlases,icons,
  sprites,images}` + `_assets/lang/{ar,en,metadata}.*` + `_assets/maps/world/*` only.
- Node 24.15 + npm 12.2.3 live at `~/work/node-v24.15.0-linux-x64/bin`; the repo's engines pin
  needs both, so export that PATH first.
- Local verification: `shot3.mjs` / `shot4.mjs` (puppeteer-core driving /usr/bin/google-chrome,
  SwiftShader). They start a static server, wait for the game, click to spawn, screenshot.
- Our code so far: `src/client/zahf/boot.ts` (Arabic default, auto-start single-player, mounts the
  starting overlay), one line in `Main.ts`, and the software-WebGL allowance in
  `render/gl/initGL.ts`. `NOTICE` carries the fork declaration and attribution.

## The four giveaways, in the order the user ranked them
1. **Bot names.** They are generated handles (AnonLotu3). Ours must be countries: مصر، تركيا،
   السعودية، إيران. Find where nations/tribes get their names (map manifest has `nations: 70`;
   look at the nation data the engine loads, `NationExecution`, and `PlayerName`/random-name
   settings) and replace with the country name for the nation's spawn area, in Arabic.
2. **Their tutorial** (21 steps, English). Replace with three Arabic lines or nothing; the pulsing
   ring already teaches the first action.
3. **Leaderboard and icon strip.** Keep the information, change the shape: our panel, our icons,
   our type, RTL.
4. **Palette.** Theirs is blue-black + yellow + orange. Ours: sand/ink/teal (suggested:
   ink #14201F, sand #E8DCC3, teal #1F6F6B, clay #B4552D, paper #F6F1E4). Override through CSS
   variables/tailwind theme rather than editing every component.

## Camera
Open on the whole world for ~2 s, then fly to the player's spawn. The renderer already has a
transform handler with zoom/pan; a short animated zoom at game start is enough.

## Then
1. Publish: create `zahf` on the token's account, push `zahf` branch as main, Pages from main/root
   with `docs/` as the site, confirm LICENSE, LICENSING.md, LICENSE-ASSETS and NOTICE in the tree.
2. WebView APK wrapping the same static build, assets bundled, signed.
3. Country dossier from the World Bank table at `/tmp/econ.json` (tools box) — real GDP and
   population per country, mapped by ISO to the nation that holds that area.

## Caveats to keep repeating
- No device has run this. Screenshots are software-rendered, so they say nothing about frame rate.
- Map assets are CC BY-SA 4.0: the published site keeps LICENSE-ASSETS and the attribution.
