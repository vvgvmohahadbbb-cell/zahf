// زحف — boots straight into a single-player world war. No menu, no account.
import {
  Difficulty,
  GameMapSize,
  GameMapType,
  GameMode,
  GameType,
} from "@openfront/engine-api/game/GameTypes";
import {
  generateID,
  generateSingleplayerGameID,
} from "@openfront/shared/SharedUtil";
import "../GameStartingModal";

const PLAYER_NAME = "أنت";

// Test-only: `?light=1` starts a small game so a probe can run on a
// software renderer. The shipped path never sets this.
function isLightTest(): boolean {
  return new URLSearchParams(location.search).get("light") === "1";
}

function testGold(): number | undefined {
  if (!isLightTest()) return undefined;
  const raw = new URLSearchParams(location.search).get("gold");
  const n = raw === null ? NaN : Number(raw);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function buildDetail() {
  const gameID = generateSingleplayerGameID();
  const clientID = generateID();
  return {
    gameID,
    source: "singleplayer",
    gameStartInfo: {
      gameID,
      players: [
        {
          clientID,
          username: PLAYER_NAME,
          clanTag: null,
        },
      ],
      config: {
        gameMap: GameMapType.World,
        gameMapSize: isLightTest() ? GameMapSize.Compact : GameMapSize.Normal,
        gameType: GameType.Singleplayer,
        gameMode: GameMode.FFA,
        difficulty: Difficulty.Easy,
        donateGold: false,
        donateTroops: false,
        nations: isLightTest() ? 6 : "disabled",
        bots: isLightTest() ? 0 : 400,
        ...(testGold() === undefined ? {} : { startingGold: testGold() }),
        infiniteGold: false,
        infiniteTroops: false,
        instantBuild: false,
        randomSpawn: false,
        maxTimerValue: null,
      },
      lobbyCreatedAt: Date.now(),
    },
  };
}

let started = false;

function start() {
  if (started) return;
  // zahf: the spawn screen shows the map, the crest and the instruction only.
  document.documentElement.classList.add("zahf-spawning");
  started = true;
  const detail = buildDetail();
  document.dispatchEvent(
    new CustomEvent("join-lobby", {
      detail,
      bubbles: true,
      composed: true,
    }),
  );
}

/** The real start flow mounts this overlay; we start without the menu, so
 *  mount it here and any code that hides it finds it. */
function ensureStartingOverlay() {
  if (document.querySelector("game-starting-modal")) return;
  const el = document.createElement("game-starting-modal");
  document.body.appendChild(el);
}

function boot() {
  // Arabic, right to left, before anything renders.
  try {
    localStorage.setItem("lang", "ar");
    // Our own three-line onboarding replaces their 21-step tutorial.
    localStorage.setItem("settings.tutorialDismissed", "true");
  } catch {
    /* private mode */
  }
  document.documentElement.setAttribute("lang", "ar");
  document.documentElement.setAttribute("dir", "rtl");
  // Give Main time to attach its join-lobby listener, then go.
  const go = () => {
    ensureStartingOverlay();
    setTimeout(start, 250);
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go);
}

boot();
