/* main-23 — phone: swash out, section title colours matched to desktop, side drawer menu.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }

  function titles() {
    if (!phone()) return;
    Array.prototype.forEach.call(document.querySelectorAll("h1 em,h2 em,h3 em"), function (e) {
      var col = "rgb(242,49,62)";
      if (e.closest(".pf-hero")) col = "rgb(239,27,44)";
      else if (e.closest("#contact") || e.closest(".pf-c2-title")) col = "rgb(255,45,63)";
      e.style.setProperty("color", col, "important");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".pf-subhead,.file-group-label"), function (e) {
      e.style.setProperty("color", "rgb(255,255,255)", "important");
    });
    var sw = document.querySelector(".pf-swash-box");
    if (sw) sw.style.setProperty("display", "none", "important");
  }

  function drawer() {
    if (!phone()) return;
    var bar = document.querySelector(".pf-topbar");
    if (!bar) return;
    var vw = window.innerWidth / 100;
    var scrim = bar.querySelector(".m22-scrim");
    if (!scrim) {
      scrim = document.createElement("div");
      scrim.className = "m22-scrim";
      scrim.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.6);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:70";
      bar.appendChild(scrim);
      scrim.addEventListener("click", function () {
        var t = document.querySelector(".pf-nav-toggle");
        if (t) t.click();
      });
    }
    var open = bar.classList.contains("pf-nav-open");
    scrim.style.setProperty("opacity", open ? "1" : "0", "important");
    scrim.style.setProperty("pointer-events", open ? "auto" : "none", "important");

    var nav = document.querySelector(".pf-nav");
    if (!nav) return;
    var geo = {
      position: "fixed", top: "0", right: "0", left: "auto", bottom: "auto",
      height: "100vh", "max-height": "none", width: "84vw", "max-width": "360px",
      margin: "0", padding: (16 * vw).toFixed(1) + "px 8% " + (10 * vw).toFixed(1) + "px",
      background: "#0e0b0c", "z-index": "80", "box-sizing": "border-box",
      "overflow-y": "auto", "border-left": "1px solid rgba(255,255,255,0.08)",
      "box-shadow": "-24px 0 60px rgba(0,0,0,0.55)", display: "flex",
      "flex-direction": "column", "justify-content": "center", gap: (1.2 * vw).toFixed(1) + "px",
      transform: open ? "translateX(0)" : "translateX(105%)",
      visibility: open ? "visible" : "hidden",
      opacity: open ? "1" : "0",
      transition: "transform .34s cubic-bezier(.22,.61,.36,1),opacity .24s ease,visibility 0s"
    };
    Object.keys(geo).forEach(function (k) { nav.style.setProperty(k, geo[k], "important"); });
    Array.prototype.forEach.call(nav.querySelectorAll(".pf-nav-link"), function (a) {
      a.style.setProperty("display", "block", "important");
      a.style.setProperty("width", "100%", "important");
      a.style.setProperty("font-size", (6.4 * vw).toFixed(1) + "px", "important");
      a.style.setProperty("line-height", "1.1", "important");
      a.style.setProperty("padding", (3.4 * vw).toFixed(1) + "px 0", "important");
      a.style.setProperty("border-bottom", "1px solid rgba(255,255,255,0.09)", "important");
      a.style.setProperty("text-align", "left", "important");
    });
  }

  function run() {
    try { titles(); drawer(); } catch (e) {}
  }

  run();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  window.addEventListener("resize", run);
  setInterval(run, 600);
  setTimeout(function () {
    var bar = document.querySelector(".pf-topbar");
    if (bar && window.MutationObserver) {
      new MutationObserver(function () { try { drawer(); } catch (e) {} })
        .observe(bar, { attributes: true, attributeFilter: ["class"] });
    }
  }, 900);
})();
