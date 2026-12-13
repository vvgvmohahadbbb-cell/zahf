// زحف — settlements standing on the map, with ruined variants after a capture.
import villageUrl from "../../../resources/zahf/buildings/village.png";
import townUrl from "../../../resources/zahf/buildings/town.png";
import cityUrl from "../../../resources/zahf/buildings/city.png";
import capitalUrl from "../../../resources/zahf/buildings/capital.png";
import portUrl from "../../../resources/zahf/buildings/port.png";
import airportUrl from "../../../resources/zahf/buildings/airport.png";
import factoryUrl from "../../../resources/zahf/buildings/factory.png";
import ruin1Url from "../../../resources/zahf/buildings/ruin1.png";
import ruin2Url from "../../../resources/zahf/buildings/ruin2.png";
import ruin3Url from "../../../resources/zahf/buildings/ruin3.png";
import ruin4Url from "../../../resources/zahf/buildings/ruin4.png";
import ruin5Url from "../../../resources/zahf/buildings/ruin5.png";

const CITY = ["City"];
const PORT = ["Port"];
const SILO = ["Missile Silo"];
const POST = ["Defense Post"];

const CITY_SPRITES = [villageUrl, townUrl, cityUrl, capitalUrl];
const RUINS = [ruin1Url, ruin2Url, ruin3Url, ruin4Url, ruin5Url];
/** How long a captured settlement stays in ruins. */
const RUIN_MS = 90_000;

interface Sprite {
  img: HTMLImageElement;
  ruinUntil: number;
  ruin: number;
  key: string;
}

interface TransformLike {
  scale?: number;
  worldToScreenCoordinates(cell: { x: number; y: number }): { x: number; y: number };
}

interface UnitLike {
  type(): string;
  tile(): number;
  owner(): {
    id(): number;
    color?(): { toHex?(): string } | string;
  } | null;
  level?(): number;
}

interface PlayerLike {
  units(type: string): readonly UnitLike[];
}

interface GameLike {
  width(): number;
  height(): number;
  units(...types: string[]): readonly UnitLike[];
}

export function attachSettlements(
  game: GameLike,
  transform: TransformLike,
): () => void {
  if (document.getElementById("zahf-settlements")) return () => {};
  const layer = document.createElement("div");
  layer.id = "zahf-settlements";
  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "6",
  });
  document.body.appendChild(layer);

  (window as unknown as Record<string, unknown>).__zahfGame = game;
  (window as unknown as Record<string, unknown>).__zahfTransform = transform;
  const nodes = new Map<number, Sprite>();
  const owners = new Map<number, number>();
  let raf = 0;

  const make = (): HTMLImageElement => {
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    Object.assign(img.style, {
      position: "absolute",
      transform: "translate(-50%, -50%)",
      transformOrigin: "50% 60%",
      pointerEvents: "none",
      willChange: "left, top, width",
      filter: "drop-shadow(0 2px 3px rgba(20, 30, 26, 0.35))",
    });
    layer.appendChild(img);
    return img;
  };

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const scale = transform.scale ?? 1;
    const now = performance.now();
    const seen = new Set<number>();
    const show = scale >= 0.25;
    let counted = 0;
    let placed = 0;

    {
      let all: UnitLike[] = [];
      try {
        all = game.units(...CITY, ...PORT, ...SILO, ...POST) as unknown as UnitLike[];
      } catch {
        all = [];
      }
      for (const unit of all) {
        const type = unit.type();
        const isCity = CITY.includes(type);
        if (!isCity && !PORT.includes(type) && !SILO.includes(type) && !POST.includes(type))
          continue;
        const tileRef = unit.tile();
        counted++;
        seen.add(tileRef);
        if (!show) continue;

        const x = tileRef % game.width();
        const y = (tileRef / game.width()) | 0;
        const p = transform.worldToScreenCoordinates({ x, y });

        let node = nodes.get(tileRef);
        if (!node) {
          node = { img: make(), ruinUntil: 0, ruin: 0, key: "" };
          nodes.set(tileRef, node);
        }

        const ownerId = unit.owner()?.id() ?? -1;
        const prev = owners.get(tileRef);
        if (prev !== undefined && prev !== ownerId) {
          node.ruinUntil = now + RUIN_MS;
          node.ruin = Math.floor(Math.random() * RUINS.length);
        }
        owners.set(tileRef, ownerId);

        const level = isCity ? Math.max(1, Math.min(4, unit.level?.() ?? 1)) : 1;
        let src: string;
        let size: number;
        if (isCity) {
          src = CITY_SPRITES[level - 1];
          size = scale * (6 + level * 3);
        } else if (PORT.includes(type)) {
          src = portUrl;
          size = scale * 7;
        } else if (SILO.includes(type)) {
          src = factoryUrl;
          size = scale * 6.5;
        } else {
          src = airportUrl;
          size = scale * 6;
        }
        const ruined = now < node.ruinUntil;
        if (ruined) {
          src = RUINS[node.ruin];
          size *= 0.9;
        }

        if (node.key !== src) {
          node.img.src = src;
          node.key = src;
        }
        node.img.style.left = `${p.x}px`;
        node.img.style.top = `${p.y}px`;
        node.img.style.width = `${Math.max(12, Math.round(size))}px`;
        node.img.style.height = "auto";
        node.img.style.display = "block";
        // zahf: the building is the marker, so the owner is shown as a ring.
        const ownerColour = (() => {
          try {
            const c = unit.owner()?.color?.();
            if (typeof c === "string") return c;
            return c?.toHex?.() ?? null;
          } catch {
            return null;
          }
        })();
        node.img.style.borderRadius = "50%";
        node.img.style.boxShadow = ownerColour
          ? `0 0 0 3px ${ownerColour}`
          : "none";
        node.img.style.opacity = ruined ? "0.85" : "1";
        placed++;
      }
    }

    (window as unknown as Record<string, unknown>).__zahfSettlements = {
      counted,
      placed,
      scale,
      nodes: nodes.size,
    };
    for (const [tileRef, node] of nodes) {
      if (!seen.has(tileRef)) {
        node.img.remove();
        nodes.delete(tileRef);
        owners.delete(tileRef);
      }
    }
  };

  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    layer.remove();
  };
}
