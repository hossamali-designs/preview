/* main-24 — phone: nudge the avatar down a little more and pull the Trusted block
   up behind it so no empty band opens under the art.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }

  function setIf(el, prop, val) {
    if (!el) return;
    if (el.style.getPropertyValue(prop) !== val) el.style.setProperty(prop, val, "important");
  }

  function fix() {
    if (!phone()) return;
    var vw = window.innerWidth / 100;
    var st = document.querySelector(".pf-hero .pf-avatar-stage");
    var b = document.querySelector("#brands");
    setIf(st, "margin-top", (14 * vw).toFixed(1) + "px");
    setIf(st, "margin-bottom", "0px");
    setIf(b, "padding-top", (14 * vw).toFixed(1) + "px");
    var nav = document.querySelector(".pf-nav");
    if (nav) {
      setIf(nav, "justify-content", "flex-start");
      setIf(nav, "padding-top", (20 * vw).toFixed(1) + "px");
      setIf(nav, "gap", "0px");
    }
    if (st) {
      var h = Math.round(st.getBoundingClientRect().width) + "px";
      Array.prototype.forEach.call(st.querySelectorAll(".pf-avatar-parallax,.pf-avatar-tilt,.pf-avatar-idle"), function (wrap) {
        setIf(wrap, "height", h);
        setIf(wrap, "top", "0px");
        setIf(wrap, "transform", "none");
      });
      Array.prototype.forEach.call(st.querySelectorAll("img"), function (img) {
        if (img.classList.contains("pf-fx-mark")) return;
        setIf(img, "height", h);
        setIf(img, "width", h);
        setIf(img, "top", "0px");
      });
    }
  }

  fix();
  setInterval(fix, 120);
  window.addEventListener("resize", fix);
  window.addEventListener("orientationchange", fix);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  setTimeout(fix, 600);
  setTimeout(fix, 1500);
  setTimeout(fix, 3000);

  setTimeout(function () {
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () { fix(); });
    var st = document.querySelector(".pf-hero .pf-avatar-stage");
    var b = document.querySelector("#brands");
    if (st) mo.observe(st, { attributes: true, attributeFilter: ["style"] });
    if (b) mo.observe(b, { attributes: true, attributeFilter: ["style"] });
  }, 800);
})();
