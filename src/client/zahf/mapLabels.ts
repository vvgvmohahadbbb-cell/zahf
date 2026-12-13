// زحف — Arabic country labels drawn over the map in the DOM.
//
// The renderer paints names from a Latin-only glyph atlas, so an Arabic game
// would still say "Ethiopia" across the world. We turn that pass off and draw
// the labels ourselves: one absolutely positioned element per nation, placed
// with the same camera transform the renderer uses, so they pan and zoom with
// the map.
import nations from "./nations.json";

interface Camera {
  scale: number;
  worldToScreenCoordinates(cell: { x: number; y: number }): {
    x: number;
    y: number;
  };
}

interface Sized {
  width(): number;
  height(): number;
}

const FULL_MAP_WIDTH = 2064;

export function attachMapLabels(
  game: Sized,
  camera: Camera,
  canvas: HTMLElement,
): () => void {
  const layer = document.createElement("div");
  layer.id = "zahf-labels";
  layer.setAttribute("dir", "rtl");
  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "5",
  });
  document.body.appendChild(layer);

  const labels = nations.map((n) => {
    const el = document.createElement("div");
    el.textContent = n.ar;
    Object.assign(el.style, {
      position: "absolute",
      transform: "translate(-50%, -50%)",
      whiteSpace: "nowrap",
      fontFamily: "Almarai, system-ui, sans-serif",
      fontWeight: "700",
      color: "#ffffff",
      textShadow:
        "0 0 3px rgba(12,20,18,.85), 0 1px 2px rgba(12,20,18,.9), 0 0 10px rgba(12,20,18,.45)",
      letterSpacing: "0",
      willChange: "transform, font-size",
      opacity: "0",
    });
    layer.appendChild(el);
    return { el, x: n.x, y: n.y };
  });

  let raf = 0;
  let running = true;

  const place = () => {
    if (!running) return;
    raf = requestAnimationFrame(place);
    const rect = canvas.getBoundingClientRect();
    const scale = camera.scale;
    // The manifest coordinates are for the full-size world; the simulation may
    // run on a downsampled copy of it.
    const shrink = game.width() / FULL_MAP_WIDTH || 1;
    const base = Math.max(9, Math.min(30, scale * 9));
    const used: { x: number; y: number; w: number; h: number }[] = [];
    const zoomFade = Math.max(0, Math.min(1, (scale - 0.5) / 0.35));

    for (const l of labels) {
      const p = camera.worldToScreenCoordinates({
        x: l.x * shrink,
        y: l.y * shrink,
      });
      const sx = p.x + rect.left;
      const sy = p.y + rect.top;
      const w = l.el.textContent!.length * base * 0.56;
      const h = base * 1.15;
      if (
        zoomFade <= 0 ||
        sx < -w ||
        sy < -h ||
        sx > window.innerWidth + w ||
        sy > window.innerHeight + h
      ) {
        l.el.style.opacity = "0";
        continue;
      }
      // Never let two names collide: the first one placed keeps the spot.
      let clash = false;
      for (const u of used) {
        if (
          Math.abs(u.x - sx) < (u.w + w) / 2 + 6 &&
          Math.abs(u.y - sy) < (u.h + h) / 2 + 2
        ) {
          clash = true;
          break;
        }
      }
      if (clash) {
        l.el.style.opacity = "0";
        continue;
      }
      used.push({ x: sx, y: sy, w, h });
      l.el.style.opacity = String(0.92 * zoomFade);
      l.el.style.fontSize = `${base}px`;
      l.el.style.left = `${sx}px`;
      l.el.style.top = `${sy}px`;
    }
  };
  place();

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    layer.remove();
  };
}

// --- Arabic player names -----------------------------------------------------
// Nations arrive with their map-file names ("France", "Greenland") and bots
// with generated handles ("SiaqMfej"). Both are Latin and both read as a fork,
// so we rewrite every player's name once the game starts: known countries map
// to their Arabic name, anything else gets an unused Arabic country name.
const byEnglish = new Map(
  nations.map((n) => [String(n.name).toLowerCase(), n.ar]),
);
const pool = nations.map((n) => n.ar);

export function attachArabicNames(game: {
  players?: () => readonly unknown[];
}): () => void {
  const done = new Set<string>();

  const pass = () => {
    let players: readonly unknown[] = [];
    try {
      players = game.players?.() ?? [];
    } catch {
      return;
    }
    let cursor = 0;
    for (const p of players) {
      // PlayerView: `name()` prefers a generated handle (anonymousName) over
      // the real one. Drop the handle so the real name is used, then Arabicise
      // the real name in place.
      const view = p as {
        anonymousName?: string | null;
        static?: { name?: string; displayName?: string };
      };
      view.anonymousName = null;
      const st = view.static;
      const current = st?.name;
      if (!st || typeof current !== "string" || done.has(current)) continue;
      const mapped = byEnglish.get(current.toLowerCase());
      if (mapped) {
        st.name = mapped;
        st.displayName = mapped;
        done.add(mapped);
        continue;
      }
      if (!/[A-Za-z]/.test(current)) {
        done.add(current); // already Arabic (the player is "أنت")
        continue;
      }
      while (done.has(pool[cursor % pool.length])) cursor++;
      const pick = pool[cursor % pool.length];
      st.name = pick;
      st.displayName = pick;
      done.add(pick);
    }
  };

  pass();
  const timer = window.setInterval(pass, 1000);
  return () => window.clearInterval(timer);
}
