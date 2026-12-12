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
        gameMapSize: GameMapSize.Compact,
        gameType: GameType.Singleplayer,
        gameMode: GameMode.FFA,
        difficulty: Difficulty.Medium,
        donateGold: false,
        donateTroops: false,
        nations: 6,
        bots: 0,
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
