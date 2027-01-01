function initKalxrHome() {
  var homepage = document.querySelector(".kalxr-homepage");
  if (!homepage || homepage.dataset.kalxrHomeInit === "true") {
    return;
  }
  homepage.dataset.kalxrHomeInit = "true";

  /* 背景图淡入：主页用这张可预加载的图，内页用 extra.css 里的固定背景 */
  var bgWrap = homepage.querySelector(".kalxr-page-bg");
  var bgImg = homepage.querySelector(".kalxr-page-bg-img");
  if (bgImg && bgWrap) {
    function markBgLoaded() {
      bgWrap.classList.add("is-loaded");
    }

    function tryReveal() {
      if (bgImg.complete && bgImg.naturalWidth > 0) {
        markBgLoaded();
        return true;
      }
      return false;
    }

    if (!tryReveal()) {
      bgImg.addEventListener("load", markBgLoaded, { once: true });
      bgImg.addEventListener("error", markBgLoaded, { once: true });
    }
  }

  /* 标题与打字机副标题 */
  var mainTitleEl = homepage.querySelector(".kalxr-main-title");
  if (mainTitleEl && homepage.dataset.kalxrTitle) {
    mainTitleEl.textContent = homepage.dataset.kalxrTitle;
  }

  var line1El = document.getElementById("kalxrLine1");
  var line2El = document.getElementById("kalxrLine2");
  var cursorEl = document.getElementById("kalxrCursor");

  var subtitleLines = [
    homepage.dataset.kalxrLine1 || "希望我的故事",
    homepage.dataset.kalxrLine2 || "能带给你力量"
  ];

  var subtitleTimer;
  var subtitlePhase = "line1";
  var subtitleIndex = 0;

  function popPart(el) {
    if (!el) {
      return;
    }
    el.classList.remove("is-pop");
    void el.offsetWidth;
    el.classList.add("is-pop");
  }

  function setCursorVisible(visible) {
    if (cursorEl) {
      cursorEl.classList.toggle("is-hidden", !visible);
    }
  }

  function resetSubtitleLines() {
    if (line1El) {
      line1El.textContent = "";
    }
    if (line2El) {
      line2El.textContent = "";
    }
    setCursorVisible(true);
    subtitlePhase = "line1";
    subtitleIndex = 0;
  }

  function subtitleLoop() {
    window.clearTimeout(subtitleTimer);

    if (!line1El || !line2El) {
      return;
    }

    if (subtitlePhase === "line1") {
      line1El.textContent = subtitleLines[0].slice(0, subtitleIndex + 1);
      subtitleIndex += 1;

      if (subtitleIndex === subtitleLines[0].length) {
        popPart(line1El);
        subtitlePhase = "line2";
        subtitleIndex = 0;
        subtitleTimer = window.setTimeout(subtitleLoop, 500);
        return;
      }

      subtitleTimer = window.setTimeout(subtitleLoop, 90);
      return;
    }

    if (subtitlePhase === "line2") {
      line2El.textContent = subtitleLines[1].slice(0, subtitleIndex + 1);
      subtitleIndex += 1;

      if (subtitleIndex === subtitleLines[1].length) {
        popPart(line2El);
        subtitlePhase = "pause";
        setCursorVisible(false);
        subtitleTimer = window.setTimeout(subtitleLoop, 2200);
        return;
      }

      subtitleTimer = window.setTimeout(subtitleLoop, 90);
      return;
    }

    if (subtitlePhase === "pause") {
      subtitlePhase = "delete2";
      subtitleIndex = subtitleLines[1].length;
      setCursorVisible(true);
      subtitleTimer = window.setTimeout(subtitleLoop, 300);
      return;
    }

    if (subtitlePhase === "delete2") {
      line2El.textContent = subtitleLines[1].slice(0, subtitleIndex - 1);
      subtitleIndex -= 1;

      if (subtitleIndex === 0) {
        subtitlePhase = "delete1";
        subtitleIndex = subtitleLines[0].length;
        subtitleTimer = window.setTimeout(subtitleLoop, 250);
        return;
      }

      subtitleTimer = window.setTimeout(subtitleLoop, 45);
      return;
    }

    if (subtitlePhase === "delete1") {
      line1El.textContent = subtitleLines[0].slice(0, subtitleIndex - 1);
      subtitleIndex -= 1;

      if (subtitleIndex === 0) {
        subtitlePhase = "line1";
        subtitleIndex = 0;
        subtitleTimer = window.setTimeout(subtitleLoop, 600);
        return;
      }

      subtitleTimer = window.setTimeout(subtitleLoop, 45);
      return;
    }
  }

  resetSubtitleLines();
  subtitleLoop();
}
