/* main-25 — phone: pull the Trusted block up so the band under the avatar art closes,
   without touching the avatar's own offsets.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }

  function fix() {
    if (!phone()) return;
    var b = document.querySelector("#brands");
    if (!b) return;
    var vw = window.innerWidth / 100;
    var t = "translateY(-" + (10 * vw).toFixed(1) + "px)";
    var mb = (-10 * vw).toFixed(1) + "px";
    if (b.style.getPropertyValue("transform") !== t) b.style.setProperty("transform", t, "important");
    if (b.style.getPropertyValue("margin-bottom") !== mb) b.style.setProperty("margin-bottom", mb, "important");
  }

  fix();
  setInterval(fix, 150);
  window.addEventListener("resize", fix);
  window.addEventListener("orientationchange", fix);
  setTimeout(fix, 600);
  setTimeout(fix, 1800);
})();
