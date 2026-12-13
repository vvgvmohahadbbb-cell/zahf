// زحف — during spawn selection the map is the screen: no resource bar, no
// troop bar, no bottom buttons. The HUD appears once the player has a country.
const HIDDEN = "zahf-spawning";

interface Spawnable {
  myPlayer?: () => {
    hasSpawned?: () => boolean;
    numTilesOwned?: () => number;
    isAlive?: () => boolean;
  } | null;
}

export function attachSpawnHud(game: Spawnable): () => void {
  const root = document.documentElement;
  let spawned = false;
  const update = () => {
    let has = false;
    try {
      const me = game.myPlayer?.() ?? null;
      if (me) {
        has =
          typeof me.hasSpawned === "function"
            ? me.hasSpawned()
            : (me.numTilesOwned?.() ?? 0) > 0;
      }
    } catch {
      has = false;
    }
    if (has !== spawned) {
      spawned = has;
      root.classList.toggle(HIDDEN, !has);
    }
  };
  update();
  const timer = window.setInterval(update, 250);
  return () => window.clearInterval(timer);
}
