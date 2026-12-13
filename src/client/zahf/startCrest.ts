import crestUrl from "../../../resources/zahf/crest.png";
import startBgUrl from "../../../resources/zahf/startbg.jpg";

/** Crest + wordmark on the start screen. Hidden as soon as a game is running. */
export function attachStartCrest(): void {
  if (document.getElementById("zahf-start-crest")) return;
  // One showing per session: a later renderer must not bring it back.
  try {
    if (sessionStorage.getItem("zahfCrestShown")) return;
    sessionStorage.setItem("zahfCrestShown", "1");
  } catch {
    /* private mode */
  }
  const wrap = document.createElement("div");
  wrap.id = "zahf-start-crest";
  wrap.innerHTML = `<img alt="" src="${crestUrl}" /><span>زحف</span>`;
  document.body.appendChild(wrap);
  document.body.style.background = `#1e2b26 url(${startBgUrl}) center / cover no-repeat fixed`;

  // The crest belongs to the spawn screen. spawnHud drops `zahf-spawning`
  // from <html> the moment the player has a country, so that is when it goes.
  const hide = () => {
    wrap.classList.add("gone");
    window.setTimeout(() => wrap.remove(), 500);
  };
  if (!document.documentElement.classList.contains("zahf-spawning")) {
    hide();
    return;
  }
  const observer = new MutationObserver(() => {
    if (document.documentElement.classList.contains("zahf-spawning")) return;
    observer.disconnect();
    hide();
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
}
