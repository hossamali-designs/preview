/* main-27 — phone: the work cards.
   - Latest Projects: the desktop 3D geometry (viewport perspective plus the side-card
     rotateY) turned on at phone width, so the cards tilt with the swipe and the scroll
     the way they do on desktop instead of sitting flat.
   - Selected Work: square image area so the artwork reads.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  var CSS = [
    "@media (max-width:899px){",
    "html body .pf-cav-vp,html body .pf .pf-cav-vp{perspective:1400px!important;perspective-origin:50% 45%!important;overflow:hidden!important}",
    "html body .pf-cav-side-l img,html body .pf .pf-cav-side-l img{transform:rotateY(24deg)!important;transform-origin:100% 50%!important}",
    "html body .pf-cav-side-r img,html body .pf .pf-cav-side-r img{transform:rotateY(-24deg)!important;transform-origin:0 50%!important}",
    "html body .pf-cav-main,html body .pf .pf-cav-main{transform-style:preserve-3d!important}",
    "html body .pf-selected-work .pf-work-imgwrap{aspect-ratio:1/1!important;height:auto!important;overflow:hidden!important;display:block!important}",
    "html body .pf-selected-work .pf-work-imgwrap .pf-cycle-img{aspect-ratio:1/1!important;width:100%!important;height:100%!important;object-fit:cover!important}",
    "html body .pf-selected-work .pf-work-grid{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:4vw!important;row-gap:6vw!important;width:100%!important;height:auto!important}",
    "html body .pf-selected-work .pf-reveal-img{aspect-ratio:auto!important;height:auto!important;width:100%!important;position:relative!important;transform:none!important}",
    "html body .pf-selected-work .pf-work-card{width:100%!important;height:auto!important;display:block!important;position:relative!important}",
    "html body .pf-selected-work .pf-work-name{font-size:4vw!important;line-height:1.15!important;margin-top:2vw!important}",
    "html body .pf-selected-work .pf-work-meta{font-size:3vw!important;line-height:1.3!important;margin-top:0.8vw!important}",
    "html body .pf-selected-work .pf-work-tag{font-size:2.7vw!important}",
    "}"
  ].join("\n");

  var st = document.getElementById("m27css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m27css";
  st.textContent = CSS;
  document.head.appendChild(st);

  function fix() {
    if (window.innerWidth > W) return;
    var vp = document.querySelector(".pf-cav-vp");
    if (vp) {
      if (vp.style.getPropertyValue("perspective") !== "1400px") vp.style.setProperty("perspective", "1400px", "important");
      vp.style.setProperty("perspective-origin", "50% 45%", "important");
      vp.style.setProperty("overflow", "hidden", "important");
    }
    Array.prototype.forEach.call(document.querySelectorAll(".pf-cav-side-l img"), function (im) {
      im.style.setProperty("transform", "rotateY(24deg)", "important");
      im.style.setProperty("transform-origin", "100% 50%", "important");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".pf-cav-side-r img"), function (im) {
      im.style.setProperty("transform", "rotateY(-24deg)", "important");
      im.style.setProperty("transform-origin", "0 50%", "important");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".pf-selected-work .pf-work-imgwrap"), function (w) {
      var b = w.getBoundingClientRect();
      if (b.width && Math.abs(b.width - b.height) > 2) {
        w.style.setProperty("aspect-ratio", "1 / 1", "important");
        w.style.setProperty("height", Math.round(b.width) + "px", "important");
      }
    });
  }

  fix();
  setInterval(fix, 600);
  window.addEventListener("resize", fix);
  setTimeout(fix, 900);
  setTimeout(fix, 2200);
})();
