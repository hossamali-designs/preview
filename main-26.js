/* main-26 — phone hero art + brands section.
   Hero art: avatar nudged lower, real crossfade between the face poses, question mark
   pulled in beside the head, nothing clipped.
   Brands: three rows of logos that travel sideways like the desktop marquee, draggable
   with a finger, logos sized to sit inside their cards, edges softened, section
   contents on one left edge, "50+" larger.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }

  var CSS = [
    "@media (max-width:899px){",
    "html body .pf-avatar-stage .pf-avatar-img{transition:opacity .5s ease!important;z-index:1!important}",
    "html body .pf-avatar-stage .pf-avatar-img.pf-pose-on{transition:opacity .5s ease!important;z-index:2!important}",
    "html body #brands .m22-strip{display:none!important}",
    "html body #brands .pf-brandmarquee .pf-brandrow{display:none!important}",
    "html body #brands .pf-brandmarquee{gap:0!important}",
    "html body #brands .pf-brandmarquee{-webkit-mask-image:linear-gradient(to right,rgba(0,0,0,0) 0,rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0) 100%)!important;mask-image:linear-gradient(to right,rgba(0,0,0,0) 0,rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0) 100%)!important}",
    "html body #brands .m26-rows{display:flex;flex-direction:column;width:100%;touch-action:pan-y}",
    "html body #brands .m26-row{display:flex;flex-shrink:0;align-items:center}",
    "html body #brands .m26-card{display:flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;overflow:hidden;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.09)}",
    "html body #brands .m26-card img{display:block;width:auto;height:auto;max-width:74%;max-height:58%;object-fit:contain}",
    "}"
  ].join("\n");
  var st = document.getElementById("m26css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m26css";
  st.textContent = CSS;
  document.head.appendChild(st);

  function setIf(el, prop, val) {
    if (!el) return;
    if (el.style.getPropertyValue(prop) !== val) el.style.setProperty(prop, val, "important");
  }

  /* ---------- hero art ---------- */
  function art() {
    if (!phone()) return;
    var stage = document.querySelector(".pf-hero .pf-avatar-stage");
    if (!stage) return;
    var vw = window.innerWidth / 100;
    var sw = Math.round(stage.getBoundingClientRect().width);

    setIf(stage, "overflow", "visible");
    Array.prototype.forEach.call(stage.querySelectorAll(".pf-avatar-parallax,.pf-avatar-tilt,.pf-avatar-idle"), function (w) {
      setIf(w, "height", sw + "px");
      setIf(w, "overflow", "visible");
      setIf(w, "top", "0px");
    });
    Array.prototype.forEach.call(stage.querySelectorAll("img"), function (img) {
      if (img.classList.contains("pf-fx-mark") || img.classList.contains("pf-avatar-fx")) return;
      setIf(img, "height", sw + "px");
      setIf(img, "width", sw + "px");
      setIf(img, "object-fit", "contain");
      setIf(img, "object-position", "center center");
    });
    setIf(stage, "transform", "translateY(" + (3.2 * vw).toFixed(1) + "px)");

    var mark = stage.querySelector(".pf-fx-mark");
    if (mark) {
      setIf(mark, "z-index", "3");
      setIf(mark, "transform", "translateX(" + (4.7 * vw).toFixed(1) + "px) translateY(-" + (1.6 * vw).toFixed(1) + "px)");
      setIf(mark, "width", (sw * 0.19).toFixed(1) + "px");
    }
  }

  /* ---------- section alignment + stat size ---------- */
  function align() {
    if (!phone()) return;
    var vw = window.innerWidth / 100;
    var para = document.querySelector("#brands .pf-brands-para");
    if (para) {
      setIf(para, "padding-left", "0px");
      setIf(para, "border-left", "0px");
    }
    var num = document.querySelector("#brands .pf-brands-stat-num");
    if (num) setIf(num, "font-size", (12.5 * vw).toFixed(1) + "px");
    var plus = document.querySelector("#brands .pf-brands-stat-plus");
    if (plus) setIf(plus, "font-size", (10.5 * vw).toFixed(1) + "px");
  }

  /* ---------- brands rows: sideways travel, draggable ---------- */
  var off = 0, last = 0, raf = 0, dragging = false, startX = 0, startOff = 0, lens = [];
  var SPEED = 38; /* px per second */

  function makeCard(src, w, h, radius) {
    var d = document.createElement("div");
    d.className = "m26-card";
    d.style.width = w + "px";
    d.style.height = h + "px";
    d.style.borderRadius = radius + "px";
    var im = src.querySelector("img");
    if (im) {
      var i2 = document.createElement("img");
      i2.src = im.getAttribute("src") || "";
      i2.alt = im.getAttribute("alt") || "";
      d.appendChild(i2);
    } else {
      d.innerHTML = src.innerHTML;
    }
    return d;
  }

  function rows() {
    if (!phone()) return;
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq) return;
    var src = [];
    Array.prototype.forEach.call(document.querySelectorAll("#brands .pf-brandcell"), function (c) {
      if (getComputedStyle(c).display !== "none") src.push(c);
    });
    if (src.length < 3) return;

    var vw = window.innerWidth / 100;
    var cardW = Math.round(40 * vw);
    var cardH = Math.round(16.4 * vw);
    var gap = Math.round(2.6 * vw);
    var radius = Math.round(3.4 * vw);
    var perRow = Math.ceil(src.length / 3);
    var sig = src.length + "x" + cardW + "x" + cardH;

    var wrap = mq.querySelector(".m26-rows");
    if (!wrap || wrap.getAttribute("data-sig") !== sig) {
      if (wrap) wrap.remove();
      wrap = document.createElement("div");
      wrap.className = "m26-rows";
      wrap.setAttribute("data-sig", sig);
      wrap.style.rowGap = gap + "px";
      lens = [];
      for (var r = 0; r < 3; r++) {
        var row = document.createElement("div");
        row.className = "m26-row";
        row.style.columnGap = gap + "px";
        row.style.height = cardH + "px";
        var items = src.slice(r * perRow, (r + 1) * perRow);
        if (!items.length) items = src.slice(0, perRow);
        for (var copy = 0; copy < 2; copy++) {
          items.forEach(function (c) { row.appendChild(makeCard(c, cardW, cardH, radius)); });
        }
        lens.push(items.length * (cardW + gap));
        wrap.appendChild(row);
      }
      mq.appendChild(wrap);
      mq.style.setProperty("height", (3 * cardH + 2 * gap) + "px", "important");
      mq.style.setProperty("padding", "0px", "important");
      mq.style.setProperty("margin", "0px", "important");
      mq.style.setProperty("display", "block", "important");
      wrap.style.setProperty("margin", "0px", "important");
      wrap.style.setProperty("padding", "0px", "important");
      wrap.style.setProperty("height", (3 * cardH + 2 * gap) + "px", "important");
      mq.style.setProperty("overflow", "hidden", "important");
    }
  }

  function paint() {
    var wrap = document.querySelector("#brands .m26-rows");
    if (!wrap || !lens.length) return;
   Hero art: avatar nudged lower, real crossfade between the face poses, question mark
   pulled in beside the head, nothing clipped.
   Brands: three rows of logos that travel sideways like the desktop marquee, draggable
   with a finger, logos sized to sit inside their cards, edges softened, section
   contents on one left edge, "50+" larger.
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  function phone() { return window.innerWidth <= W; }

  var CSS = [
    "@media (max-width:899px){",
    "html body .pf-avatar-stage .pf-avatar-img{transition:opacity .5s ease!important;z-index:1!important}",
    "html body .pf-avatar-stage .pf-avatar-img.pf-pose-on{transition:opacity .5s ease!important;z-index:2!important}",
    "html body #brands .m22-strip{display:none!important}",
    "html body #brands .pf-brandmarquee .pf-brandrow{display:none!important}",
    "html body #brands .pf-brandmarquee{gap:0!important}",
    "html body #brands .pf-brandmarquee{-webkit-mask-image:linear-gradient(to right,rgba(0,0,0,0) 0,rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0) 100%)!important;mask-image:linear-gradient(to right,rgba(0,0,0,0) 0,rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0) 100%)!important}",
    "html body #brands .m26-rows{display:flex;flex-direction:column;width:100%;touch-action:pan-y}",
    "html body #brands .m26-row{display:flex;flex-shrink:0;align-items:center}",
    "html body #brands .m26-card{display:flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;overflow:hidden;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.09)}",
    "html body #brands .m26-card img{display:block;width:auto;height:auto;max-width:74%;max-height:58%;object-fit:contain}",
    "}"
  ].join("\n");
  var st = document.getElementById("m26css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m26css";
  st.textContent = CSS;
  document.head.appendChild(st);

  function setIf(el, prop, val) {
    if (!el) return;
    if (el.style.getPropertyValue(prop) !== val) el.style.setProperty(prop, val, "important");
  }

  /* ---------- hero art ---------- */
  function art() {
    if (!phone()) return;
    var stage = document.querySelector(".pf-hero .pf-avatar-stage");
    if (!stage) return;
    var vw = window.innerWidth / 100;
    var sw = Math.round(stage.getBoundingClientRect().width);

    setIf(stage, "overflow", "visible");
    Array.prototype.forEach.call(stage.querySelectorAll(".pf-avatar-parallax,.pf-avatar-tilt,.pf-avatar-idle"), function (w) {
      setIf(w, "height", sw + "px");
      setIf(w, "overflow", "visible");
      setIf(w, "top", "0px");
    });
    Array.prototype.forEach.call(stage.querySelectorAll("img"), function (img) {
      if (img.classList.contains("pf-fx-mark") || img.classList.contains("pf-avatar-fx")) return;
      setIf(img, "height", sw + "px");
      setIf(img, "width", sw + "px");
      setIf(img, "object-fit", "contain");
      setIf(img, "object-position", "center center");
    });
    setIf(stage, "transform", "translateY(" + (3.2 * vw).toFixed(1) + "px)");

    var mark = stage.querySelector(".pf-fx-mark");
    if (mark) {
      setIf(mark, "z-index", "3");
      setIf(mark, "transform", "translateX(" + (4.7 * vw).toFixed(1) + "px) translateY(-" + (1.6 * vw).toFixed(1) + "px)");
      setIf(mark, "width", (sw * 0.19).toFixed(1) + "px");
    }
  }

  /* ---------- section alignment + stat size ---------- */
  function align() {
    if (!phone()) return;
    var vw = window.innerWidth / 100;
    var para = document.querySelector("#brands .pf-brands-para");
    if (para) {
      setIf(para, "padding-left", "0px");
      setIf(para, "border-left", "0px");
    }
    var num = document.querySelector("#brands .pf-brands-stat-num");
    if (num) setIf(num, "font-size", (12.5 * vw).toFixed(1) + "px");
    var plus = document.querySelector("#brands .pf-brands-stat-plus");
    if (plus) setIf(plus, "font-size", (10.5 * vw).toFixed(1) + "px");
  }

  /* ---------- brands rows: sideways travel, draggable ---------- */
  var off = 0, last = 0, raf = 0, dragging = false, startX = 0, startOff = 0, lens = [];
  var SPEED = 38; /* px per second */

  function makeCard(src, w, h, radius) {
    var d = document.createElement("div");
    d.className = "m26-card";
    d.style.width = w + "px";
    d.style.height = h + "px";
    d.style.borderRadius = radius + "px";
    var im = src.querySelector("img");
    if (im) {
      var i2 = document.createElement("img");
      i2.src = im.getAttribute("src") || "";
      i2.alt = im.getAttribute("alt") || "";
      d.appendChild(i2);
    } else {
      d.innerHTML = src.innerHTML;
    }
    return d;
  }

  function rows() {
    if (!phone()) return;
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq) return;
    var src = [];
    Array.prototype.forEach.call(document.querySelectorAll("#brands .pf-brandcell"), function (c) {
      if (getComputedStyle(c).display !== "none") src.push(c);
    });
    if (src.length < 3) return;

    var vw = window.innerWidth / 100;
    var cardW = Math.round(40 * vw);
    var cardH = Math.round(16.4 * vw);
    var gap = Math.round(2.6 * vw);
    var radius = Math.round(3.4 * vw);
    var perRow = Math.ceil(src.length / 3);
    var sig = src.length + "x" + cardW + "x" + cardH;

    var wrap = mq.querySelector(".m26-rows");
    if (!wrap || wrap.getAttribute("data-sig") !== sig) {
      if (wrap) wrap.remove();
      wrap = document.createElement("div");
      wrap.className = "m26-rows";
      wrap.setAttribute("data-sig", sig);
      wrap.style.rowGap = gap + "px";
      lens = [];
      for (var r = 0; r < 3; r++) {
        var row = document.createElement("div");
        row.className = "m26-row";
        row.style.columnGap = gap + "px";
        row.style.height = cardH + "px";
        var items = src.slice(r * perRow, (r + 1) * perRow);
        if (!items.length) items = src.slice(0, perRow);
        for (var copy = 0; copy < 2; copy++) {
          items.forEach(function (c) { row.appendChild(makeCard(c, cardW, cardH, radius)); });
        }
        lens.push(items.length * (cardW + gap));
        wrap.appendChild(row);
      }
      mq.appendChild(wrap);
      mq.style.setProperty("height", (3 * cardH + 2 * gap) + "px", "important");
      mq.style.setProperty("padding", "0px", "important");
      mq.style.setProperty("margin", "0px", "important");
      mq.style.setProperty("display", "block", "important");
      wrap.style.setProperty("margin", "0px", "important");
      wrap.style.setProperty("padding", "0px", "important");
      wrap.style.setProperty("height", (3 * cardH + 2 * gap) + "px", "important");
      mq.style.setProperty("overflow", "hidden", "important");
    }
  }

  function paint() {
    var wrap = document.querySelector("#brands .m26-rows");
    if (!wrap || !lens.length) return;
    var rowsEl = wrap.children;
    for (var i = 0; i < rowsEl.length; i++) {
      var len = lens[i] || 1;
      var dir = i === 1 ? 1 : -1;
      var x = ((off * dir) % len + len) % len;
      rowsEl[i].style.transform = "translate3d(" + (-x).toFixed(2) + "px,0,0)";
    }
  }

  function tick(ts) {
    raf = requestAnimationFrame(tick);
    if (!last) last = ts;
    var dt = Math.min(64, ts - last) / 1000;
    last = ts;
    if (!phone() || !lens.length) return;
    if (!dragging) off += SPEED * dt;
    paint();
  }

  function bindDrag() {
    var mq = document.querySelector("#brands .pf-brandmarquee");
    if (!mq || mq.getAttribute("data-m26drag")) return;
    mq.setAttribute("data-m26drag", "1");
    mq.style.setProperty("touch-action", "pan-y", "important");
    mq.addEventListener("pointerdown", function (e) {
      if (!phone()) return;
      dragging = true;
      startX = e.clientX;
      startOff = off;
      try { mq.setPointerCapture(e.pointerId); } catch (err) {}
    }, { passive: true });
    mq.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      off = startOff + (startX - e.clientX);
      paint();
    }, { passive: true });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      try { mq.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    mq.addEventListener("pointerup", end, { passive: true });
    mq.addEventListener("pointercancel", end, { passive: true });
    mq.addEventListener("pointerleave", end, { passive: true });
  }

  function run() {
    try { art(); align(); rows(); bindDrag(); paint(); } catch (e) {}
  }

  if (!raf) raf = requestAnimationFrame(tick);
  run();
  setInterval(run, 500);
  window.addEventListener("resize", run);
  window.addEventListener("orientationchange", run);
  setTimeout(run, 700);
  setTimeout(run, 1800);
  setTimeout(run, 3500);
})();
