// App Store links (a.store) from TikTok's and Instagram's in-app browsers, which often can't
// open the App Store: try the App Store app, then the web listing, and if the page is still
// here after 2 s, show how to open it in the real browser.
(function () {
  if (!/TikTok|Bytedance|musical_ly|trill|Instagram/i.test(navigator.userAgent || "")) return;
  var hint = document.createElement("div");
  hint.className = "hint";
  hint.setAttribute("role", "dialog");
  hint.setAttribute("aria-live", "polite");
  hint.innerHTML =
    '<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">' +
    '<path d="M14 84 C 30 52, 50 34, 78 16" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M56 14 L 80 14 L 80 38" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<div class="bubble">Tap <span class="dots">•••</span> and choose “Open in browser”.' +
    '<span class="close">Tap anywhere to close</span></div>';
  document.body.appendChild(hint);
  hint.addEventListener("click", function () { hint.classList.remove("on"); });

  var left = false, timers = [];
  function away() { left = true; while (timers.length) clearTimeout(timers.pop()); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) away(); });
  window.addEventListener("pagehide", away);

  var links = document.querySelectorAll("a.store");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
      var store = this.href;
      e.preventDefault();
      left = false;
      window.location.href = store.replace(/^https:/, "itms-apps:");
      timers.push(setTimeout(function () { if (!left && !document.hidden) window.location.href = store; }, 700));
      timers.push(setTimeout(function () { if (!left && !document.hidden) hint.classList.add("on"); }, 2000));
    });
  }
})();
