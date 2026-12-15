/* main-22 — phone brands pass.
   Phone only (max-width 899px). Desktop untouched.
   - headline accent colour matched to desktop (red "Brands.")
   - "50+" figure styled like desktop: Aime serif, red, sized from the viewport width
   - brand cards a little smaller, a three-row window (six logos) with the rest
     drifting through on a continuous vertical loop, draggable with a finger
   - tightened space after the hero and around the brands heading */
(function () {
  var W = 899;
  var CSS = [
    "@media (max-width:899px){",
    "html body #brands{padding-top:4vw!important;padding-bottom:6vw!important}",
    "html body #brands .pf-brands-top{margin-bottom:4.5vw!important}",
    "html body #brands .pf-brands-accent{color:rgb(242,49,62)!important}",
    "html body #brands .pf-brandrow{height:auto!important;overflow:visible!important}",
    "html body #brands .pf-brandmarquee{overflow:hidden!important;display:block!important;padding:0!important;position:relative!important;box-sizing:border-box!important}",
    "html body #brands .pf-brandtrack{display:none!important}",
    "html body #brands .m22-strip{display:grid!important;grid-template-columns:1fr 1fr!important;width:100%!important;touch-action:none!important;will-change:transform!important;cursor:grab!important}",
    "html body #brands .m22-cell{display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;overflow:hidden!important;background:rgba(255,255,255,0.02)!important;border:1px solid rgba(255,255,255,0.09)!important}",
    "html body #brands .m22-cell img{display:block!important;width:auto!important;height:auto!important;max-width:86%!important;max-height:100%!important;object-fit:contain!important}",
    "html body #brands .pf-brands-statcell-inner{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0.3vw!important}",
    "html body #brands .pf-brands-stat-num{font-family:Aime,Georgia,serif!important;color:rgb(242,49,62)!important;font-size:7.8vw!important;line-height:0.94!important;letter-spacing:-0.02em!important;font-weight:400!important;display:flex!important;align-items:flex-start!important}",
    "html body #brands .pf-brands-stat-num span{font-family:inherit!important;color:inherit!important;font-size:inherit!important;font-weight:400!important;letter-spacing:inherit!important;line-height:inherit!important}",
    "html body #brands .pf-brands-stat-plus{font-size:6.6vw!important}",
    "html body #brands .pf-brands-stat-label{font-family:Aime,Georgia,serif!important;color:rgb(244,239,236)!important;font-size:3.6vw!important;line-height:1.1!important;letter-spacing:-0.01em!important;font-weight:400!important}",
    "html body .pf-hero .pf-avatar-stage{overflow:visible!important}",
    "}"
  ].join("\n");

  var st = document.getElementById("m22css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m22css";
  st.textContent = CSS;
  document.head.appendChild(st);

  function phone() { return window.innerWidth <= W; }

  var off = 0, loopLen = 0, last = 0, raf = 0, dragging = false, startY = 0, startOff = 0;
  var SPEED = 20; /* px per second */

  function uniqueCells() {
    var all = document.querySelectorAll("#brands .pf-brandcell");
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (getComputedStyle(c).display === "none") continue;
      out.push(c);
    }
    return out;
  }

  function build() {
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq) return;
    var cells = uniqueCells();
    if (!cells.length) return;

    var vw = window.innerWidth / 100;
    var rowH = Math.round(16.2 * vw);
    var gap = Math.round(2.6 * vw);
    var rows = Math.ceil(cells.length / 2);
    loopLen = rows * (rowH + gap);
    var viewH = 3 * rowH + 2 * gap;

    var sig = cells.length + "x" + rowH + "x" + gap;
    var strip = mq.querySelector(".m22-strip");
    if (!strip || strip.getAttribute("data-sig") !== sig) {
      if (strip) strip.remove();
      strip = document.createElement("div");
      strip.className = "m22-strip";
      strip.setAttribute("data-sig", sig);
      strip.style.columnGap = gap + "px";
      strip.style.rowGap = gap + "px";
      var frag = document.createDocumentFragment();
      for (var copy = 0; copy < 2; copy++) {
        for (var i = 0; i < cells.length; i++) {
          var src = cells[i];
          var d = document.createElement("div");
          d.className = "m22-cell";
          d.style.height = rowH + "px";
          d.style.borderRadius = (3.6 * vw).toFixed(1) + "px";
          d.style.padding = (2.4 * vw).toFixed(1) + "px";
          var im = src.querySelector("img");
          if (im) {
            var i2 = document.createElement("img");
            i2.src = im.getAttribute("src") || "";
            i2.alt = im.getAttribute("alt") || "";
            d.appendChild(i2);
          } else {
            d.innerHTML = src.innerHTML;
          }
          frag.appendChild(d);
        }
      }
      strip.appendChild(frag);
      mq.appendChild(strip);
    }
    mq.style.setProperty("height", viewH + "px", "important");
  }

  function paint() {
    var strip = document.querySelector("#brands .m22-strip");
    if (!strip || !loopLen) return;
    var y = ((off % loopLen) + loopLen) % loopLen;
    strip.style.transform = "translate3d(0," + (-y).toFixed(2) + "px,0)";
  }

  function tick(ts) {
    raf = requestAnimationFrame(tick);
    if (!last) last = ts;
    var dt = Math.min(64, ts - last) / 1000;
    last = ts;
    if (!phone() || !loopLen) return;
    if (!dragging) off += SPEED * dt;
    paint();
  }

  function bindDrag() {
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq || mq.getAttribute("data-m22drag")) return;
    mq.setAttribute("data-m22drag", "1");
    mq.addEventListener("pointerdown", function (e) {
      if (!phone()) return;
      dragging = true;
      startY = e.clientY;
      startOff = off;
      try { mq.setPointerCapture(e.pointerId); } catch (err) {}
      mq.style.cursor = "grabbing";
    }, { passive: true });
    mq.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      off = startOff - (e.clientY - startY);
      paint();
    }, { passive: true });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      mq.style.cursor = "grab";
      try { mq.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    mq.addEventListener("pointerup", end, { passive: true });
    mq.addEventListener("pointercancel", end, { passive: true });
    mq.addEventListener("pointerleave", end, { passive: true });
    mq.addEventListener("touchmove", function (e) { if (dragging) e.preventDefault(); }, { passive: false });
  }

  var t;
  /* avatar: square stage so the 1000x1000 render is never cropped, pushed down
     under the two pills so the whole head shows */
  function avatar() {
    var stage = document.querySelector(".pf-hero .pf-avatar-stage");
    if (!stage) return;
    var vw = window.innerWidth / 100;
    var w = Math.min(52 * vw, 216);
    stage.style.setProperty("width", w.toFixed(1) + "px", "important");
    stage.style.setProperty("max-width", "none", "important");
    stage.style.setProperty("height", w.toFixed(1) + "px", "important");
    stage.style.setProperty("aspect-ratio", "1 / 1", "important");
    stage.style.setProperty("min-height", "0", "important");
    stage.style.setProperty("max-height", "none", "important");
    stage.style.setProperty("margin-top", (7 * vw).toFixed(1) + "px", "important");
    stage.style.setProperty("margin-bottom", (5 * vw).toFixed(1) + "px", "important");
    stage.style.setProperty("overflow", "visible", "important");
    Array.prototype.forEach.call(stage.querySelectorAll("img"), function (img) {
      if (img.classList.contains("pf-fx-mark")) return;
      img.style.setProperty("width", "100%", "important");
      img.style.setProperty("height", "100%", "important");
      img.style.setProperty("top", "0", "important");
      img.style.setProperty("left", "0", "important");
      img.style.setProperty("object-fit", "contain", "important");
      img.style.setProperty("object-position", "center center", "important");
    });
  }

  function space() {
    var vw = window.innerWidth / 100;
    var b = document.querySelector("#brands");
    if (b) {
      b.style.setProperty("padding-top", (4 * vw).toFixed(1) + "px", "important");
      b.style.setProperty("padding-bottom", (6 * vw).toFixed(1) + "px", "important");
    }
    var top = document.querySelector("#brands .pf-brands-top");
    if (top) top.style.setProperty("margin-bottom", (4.5 * vw).toFixed(1) + "px", "important");
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (mq) {
      mq.style.setProperty("margin-top", "0", "important");
      mq.style.setProperty("top", "0", "important");
      mq.style.setProperty("padding-bottom", "0", "important");
    }
    var foot = document.querySelector("#brands .pf-brands-foot");
    if (foot) foot.style.setProperty("top", "0", "important");
  }

  function reassert() {
    if (!phone()) return;
    try { avatar(); space(); } catch (e) {}
  }

  function run() {
    clearTimeout(t);
    t = setTimeout(function () {
      if (!phone()) { off = 0; return; }
      try { build(); bindDrag(); paint(); avatar(); space(); } catch (e) {}
    }, 90);
  }

  setInterval(reassert, 700);
  if (!raf) raf = requestAnimationFrame(tick);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("resize", run);
  window.addEventListener("orientationchange", run);
  setTimeout(run, 800);
  setTimeout(run, 2000);
  setTimeout(run, 4000);
})();
