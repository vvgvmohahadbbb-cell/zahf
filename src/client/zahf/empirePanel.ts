/**
 * زحف — empire summary panel and the five-button bottom bar.
 *
 * One panel at a time, built in code with our own Arabic strings (never text
 * lifted from a generated image). The bar is the only bottom control surface
 * on a phone: everything else lives behind it.
 */

const INK = "#2c3a33";
const INK_SOFT = "#4a5a51";
const CREAM = "#f2e9d8";
const CREAM_HI = "#f8f1e3";
const LINE = "#c9bea8";
const GOLD = "#c9a227";
const TEAL = "#0f3d3e";

const AR = {
  panelTitle: "ملخص الإمبراطورية",
  resources: "الموارد",
  gold: "الذهب",
  troops: "القوات",
  land: "الأرض",
  cities: "المدن",
  army: "الجيوش والقوات",
  soldiers: "الجنود",
  tiles: "الأراضي",
  settlements: "المدن والمصانع",
  city: "مدن",
  port: "موانئ",
  factory: "مصانع",
  silo: "منصات صواريخ",
  defense: "نقاط دفاع",
  empty: "لم يُبنَ هذا القسم بعد",
  barFortress: "القلعة",
  barMap: "الخريطة",
  barCommand: "القيادة",
  barResearch: "الأبحاث",
  barRelations: "العلاقات",
};

interface PlayerLike {
  isMe?: () => boolean;
  troops?: () => number;
  gold?: () => bigint | number;
  numTilesOwned?: () => number;
  units?: (...types: string[]) => { type?: () => string }[];
  name?: () => string;
  displayName?: () => string;
  static?: { name?: string; displayName?: string };
}

interface GameLike {
  myPlayer?: () => PlayerLike | null;
}

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}م`;
  if (n >= 10_000) return `${Math.round(n / 1000)}ألف`;
  return Math.round(n).toLocaleString("en-US");
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  style: Partial<CSSStyleDeclaration>,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  if (text !== undefined) node.textContent = text;
  return node;
}

function rule(): HTMLElement {
  return el("div", {
    height: "1px",
    background: `linear-gradient(to left, transparent, ${GOLD}, transparent)`,
    margin: "7px 0",
    opacity: "0.7",
  });
}

function heading(text: string): HTMLElement {
  return el(
    "div",
    {
      fontSize: "13px",
      fontWeight: "800",
      color: INK,
      margin: "2px 0 6px",
      textAlign: "center",
    },
    text,
  );
}

function chip(label: string, value: string): HTMLElement {
  const box = el("div", {
    flex: "1 1 0",
    minWidth: "0",
    background: CREAM_HI,
    border: `1px solid ${LINE}`,
    borderRadius: "8px",
    padding: "6px 4px",
    textAlign: "center",
  });
  box.appendChild(
    el(
      "div",
      { fontSize: "15px", fontWeight: "800", color: INK, lineHeight: "1.2" },
      value,
    ),
  );
  box.appendChild(
    el(
      "div",
      { fontSize: "11px", color: INK_SOFT, marginTop: "2px" },
      label,
    ),
  );
  return box;
}

function row(label: string, value: string): HTMLElement {
  const line = el("div", {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "3px 2px",
    fontSize: "12px",
    color: INK,
  });
  line.appendChild(el("span", { color: INK_SOFT }, label));
  line.appendChild(el("span", { fontWeight: "700" }, value));
  return line;
}

export function attachEmpirePanel(game: GameLike): () => void {
  if (document.getElementById("zahf-empire-root")) return () => {};

  const root = el("div", {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    zIndex: "40",
    direction: "rtl",
  });
  root.id = "zahf-empire-root";

  const panel = el("div", {
    position: "absolute",
    bottom: "64px",
    left: "12px",
    width: "min(300px, 74vw)",
    maxHeight: "calc(100% - 96px)",
    overflowY: "auto",
    background: CREAM,
    border: `1px solid ${LINE}`,
    borderRadius: "12px",
    boxShadow: "0 10px 24px rgba(21,26,27,0.28)",
    padding: "10px 12px",
    fontFamily: "Almarai, system-ui, sans-serif",
    color: INK,
    display: "none",
    pointerEvents: "auto",
  });

  const title = heading(AR.panelTitle);
  panel.appendChild(title);
  panel.appendChild(rule());

  const chipRow = el("div", { display: "flex", gap: "6px", marginBottom: "4px" });
  panel.appendChild(chipRow);
  panel.appendChild(rule());

  const citySection = el("div", {});
  panel.appendChild(citySection);

  root.appendChild(panel);

  // ── the five-button bar ────────────────────────────────────────────────
  const bar = el("div", {
    position: "absolute",
    bottom: "10px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "6px",
    padding: "6px",
    background: CREAM,
    border: `1px solid ${LINE}`,
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(21,26,27,0.26)",
    pointerEvents: "auto",
    fontFamily: "Almarai, system-ui, sans-serif",
  });

  const buttons: { key: string; label: string; glyph: string }[] = [
    { key: "fortress", label: AR.barFortress, glyph: "◈" },
    { key: "map", label: AR.barMap, glyph: "◍" },
    { key: "command", label: AR.barCommand, glyph: "⛉" },
    { key: "research", label: AR.barResearch, glyph: "✧" },
    { key: "relations", label: AR.barRelations, glyph: "❖" },
  ];

  let open: string | null = null;

  const setPanel = (key: string | null) => {
    open = key;
    for (const b of buttons) {
      const node = bar.querySelector<HTMLElement>(`[data-zahf-bar="${b.key}"]`);
      if (!node) continue;
      const active = key === b.key;
      node.style.background = active ? TEAL : CREAM_HI;
      node.style.color = active ? CREAM_HI : INK;
      node.style.borderColor = active ? GOLD : LINE;
    }
    if (key === null) {
      panel.style.display = "none";
      return;
    }
    panel.style.display = "block";
    if (key !== "command") {
      title.textContent = AR.panelTitle;
      chipRow.style.display = "none";
      citySection.innerHTML = "";
      const note = el(
        "div",
        { fontSize: "13px", color: INK_SOFT, textAlign: "center", padding: "18px 0" },
        AR.empty,
      );
      citySection.appendChild(note);
    } else {
      chipRow.style.display = "flex";
      citySection.innerHTML = "";
      refresh();
    }
  };

  const refresh = () => {
    if (open !== "command") return;
    const me = game.myPlayer?.() ?? null;
    if (!me) return;
    const troops = me.troops?.() ?? 0;
    const goldRaw = me.gold?.() ?? 0;
    const gold = typeof goldRaw === "bigint" ? Number(goldRaw) : goldRaw;
    const tiles = me.numTilesOwned?.() ?? 0;

    const units = me.units?.() ?? [];
    const count = (type: string) =>
      units.filter((u) => (u.type?.() ?? "") === type).length;
    const cities = count("City");
    const ports = count("Port");
    const factories = count("Factory");

    title.textContent = me.static?.displayName ?? me.static?.name ?? AR.panelTitle;

    chipRow.innerHTML = "";
    chipRow.appendChild(chip(AR.gold, fmt(gold)));
    chipRow.appendChild(chip(AR.troops, fmt(troops)));
    chipRow.appendChild(chip(AR.land, fmt(tiles)));
    chipRow.appendChild(chip(AR.cities, String(cities)));


    citySection.innerHTML = "";
    citySection.appendChild(heading(AR.settlements));
    citySection.appendChild(row(AR.city, String(cities)));
    citySection.appendChild(row(AR.port, String(ports)));
    citySection.appendChild(row(AR.factory, String(factories)));

  };

  for (const b of buttons) {
    const btn = el("button", {
      flex: "0 0 auto",
      minWidth: "54px",
      height: "46px",
      whiteSpace: "nowrap",
      padding: "4px 8px",
      background: CREAM_HI,
      border: `1px solid ${LINE}`,
      borderRadius: "10px",
      color: INK,
      fontFamily: "Almarai, system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1px",
      cursor: "pointer",
    });
    btn.dataset.zahfBar = b.key;
    btn.appendChild(el("span", { fontSize: "15px", lineHeight: "1" }, b.glyph));
    btn.appendChild(
      el("span", { fontSize: "10px", lineHeight: "1.1" }, b.label),
    );
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPanel(open === b.key ? null : b.key);
    });
    bar.appendChild(btn);
  }

  root.appendChild(bar);

  // Tapping elsewhere closes the panel: the map stays fully visible.
  const onDocPointer = (e: Event) => {
    const target = e.target as Node | null;
    if (open === null || !target) return;
    if (panel.contains(target) || bar.contains(target)) return;
    setPanel(null);
  };
  document.addEventListener("pointerdown", onDocPointer, true);

  document.body.appendChild(root);
  const timer = window.setInterval(refresh, 700);

  return () => {
    window.clearInterval(timer);
    document.removeEventListener("pointerdown", onDocPointer, true);
    root.remove();
  };
}
