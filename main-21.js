/* main-21 — phone hero pass, proportional to viewport width.
   Phone only (max-width 899px). Desktop untouched.
   Ratios from his hero mock (720x1280): side padding 8%, eyebrow 2.7vw,
   heading 11vw (auto-fitted to 3 lines like the mock), body 3.2vw,
   primary pill 9vw, two outlined pills 8.6vw with 1.7vw gap, art 71.5vw
   at 515:429, talk pill 33vw x 9.3vw. */
(function () {
  var W = 899;
  var css = [
    "@media (max-width: 899px){",
    "html body,html body #root{width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important;box-sizing:border-box!important}",
    "html body main.file-card{padding:0!important;max-width:100%!important;width:100%!important;margin:0!important;box-sizing:border-box!important}",
    "html body main.file-card section,html body .pf section,html body section{width:100%!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;padding-left:8%!important;padding-right:8%!important}",
    "html body .pf,html body #work,html body #brands,html body #services,html body #process,html body #about,html body #contact,html body #pf-sky{width:100%!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;box-sizing:border-box!important}",
    "html body .pf-hero{min-height:0!important;height:auto!important;padding:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important}",
    "html body .pf-hero>*{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}",
    "html body .pf-hero .pf-kicker br{display:none!important}",
    "html body .pf-hero .pf-btn-ghost::before,html body .pf-hero .pf-btn-ghost::after{display:none!important;content:none!important;border:0!important;width:0!important}",
    "}"
  ].join("\n");

  var st = document.createElement("style");
  st.setAttribute("data-m21", "1");
  st.textContent = css;
  document.head.appendChild(st);

  function set(el, decls) {
    if (!el) return;
    Object.keys(decls).forEach(function (k) {
      el.style.setProperty(k, decls[k], "important");
    });
  }
  function clear(el, props) {
    if (!el) return;
    props.forEach(function (p) { el.style.removeProperty(p); });
  }

  var PROPS = ["height","min-height","max-height","width","min-width","max-width","margin","margin-top","margin-left","margin-right",
    "padding","padding-left","padding-right","font-size","line-height","letter-spacing","white-space",
    "display","align-items","justify-content","flex-direction","gap","grid-template-columns","grid-column",
    "border","border-radius","background","box-shadow","object-fit","aspect-ratio","transform","overflow","position"];

  var applied = [];

  function fitHeading(qa) {
    if (!qa) return;
    var vw = window.innerWidth / 100;
    var col = qa.clientWidth || qa.getBoundingClientRect().width;
    var phrase = null;
    Array.prototype.forEach.call(qa.querySelectorAll("span"), function (sp) {
      if (!phrase && /impossible/i.test(sp.textContent || "")) phrase = sp;
    });
    var cs = getComputedStyle(phrase || qa);
    var probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;left:-9999px;white-space:nowrap;font-size:100px;" +
      "font-family:" + cs.fontFamily + ";font-weight:" + cs.fontWeight + ";font-style:" + cs.fontStyle +
      ";letter-spacing:" + cs.letterSpacing + ";text-transform:" + cs.textTransform;
    probe.textContent = "impossible to ignore.";
    document.body.appendChild(probe);
    var per = probe.getBoundingClientRect().width / 100;
    probe.remove();
    var size = per > 0 ? (col * 0.94) / per : 9 * vw;
    var cap = 9.6 * vw;
    if (size > cap) size = cap;
    var px = size.toFixed(2) + "px";
    qa.style.setProperty("font-size", px, "important");
    qa.style.setProperty("line-height", "1.02", "important");
    qa.style.setProperty("letter-spacing", "-0.02em", "important");
    Array.prototype.forEach.call(qa.querySelectorAll("span,em"), function (el) {
      el.style.setProperty("font-size", px, "important");
      el.style.setProperty("line-height", "1.02", "important");
      el.style.setProperty("letter-spacing", "-0.02em", "important");
    });
  }

  function forceBreaks(qa) {
    if (!qa) return;
    if (!qa.querySelector("br[data-m21br]")) {
      var walker = document.createTreeWalker(qa, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var t = node.nodeValue || "";
        var m = t.match(/Got an idea\?/) || t.match(/Let['\u2019]s make it/);
        if (!m) return;
        var end = m.index + m[0].length;
        var rest = t.slice(end);
        node.nodeValue = t.slice(0, end);
        var br = document.createElement("br");
        br.setAttribute("data-m21br", "1");
        if (node.parentNode) {
          node.parentNode.insertBefore(br, node.nextSibling);
          if (rest.trim()) node.parentNode.insertBefore(document.createTextNode(rest), br.nextSibling);
        }
      });
    }
    Array.prototype.forEach.call(qa.querySelectorAll("span,em"), function (el) {
      el.style.setProperty("display", "inline", "important");
      el.style.setProperty("white-space", "normal", "important");
    });
    qa.style.setProperty("white-space", "normal", "important");
    qa.style.setProperty("text-wrap", "wrap", "important");
  }

  function placeSwash(qa) {
    var box = document.querySelector(".pf-swash-box");
    if (!box || !qa) return;
    var node = null, n;
    var w = document.createTreeWalker(qa, NodeFilter.SHOW_TEXT, null);
    while ((n = w.nextNode())) {
      if (/ignore/i.test(n.nodeValue || "")) { node = n; break; }
    }
    if (!node) return;
    var t = node.nodeValue || "";
    var i = t.toLowerCase().indexOf("ignore");
    if (i < 0) return;
    var rg = document.createRange();
    rg.setStart(node, i);
    rg.setEnd(node, i + 6);
    var r = rg.getBoundingClientRect();
    var qr = qa.getBoundingClientRect();
    if (!r.width) return;
    set(box, {
      position: "absolute",
      inset: "auto",
      left: (r.left - qr.left).toFixed(1) + "px",
      top: (r.bottom - qr.top - 2).toFixed(1) + "px",
      right: "auto",
      bottom: "auto",
      width: r.width.toFixed(1) + "px",
      "margin-left": "0",
      "margin-right": "0",
      transform: "none",
      "z-index": "0"
    });
    Array.prototype.forEach.call(box.querySelectorAll("img"), function (img) {
      set(img, {
        width: "100%",
        height: "auto",
        position: "relative",
        top: "0",
        left: "0",
        right: "auto",
        bottom: "auto",
        transform: "none"
      });
    });
  }

  function scrollFace() {
    var imgs = document.querySelectorAll(".pf-avatar-stage .pf-avatar-img");
    if (!imgs.length) return;
    var mark = document.querySelector(".pf-avatar-stage .pf-fx-mark");
    var bulb = document.querySelector(".pf-avatar-stage .pf-avatar-fx:not(.pf-fx-mark)");
    var hero = document.querySelector(".pf-hero");
    if (!hero) return;
    var root = document.getElementById("root");
    var scroller = root && root.scrollHeight > root.clientHeight + 20 ? root : window;
    var top = scroller === window ? window.scrollY : root.scrollTop;
    var heroTop = hero.getBoundingClientRect().top + top;
    var p = (top - heroTop) / Math.max(1, hero.offsetHeight * 0.55);
    var curious = p > 0.22;
    Array.prototype.forEach.call(imgs, function (img, i) {
      var on = curious ? i === 1 : i === 0;
      img.classList.toggle("pf-pose-on", on);
    });
    if (mark) {
      mark.classList.toggle("pf-fx-on", curious);
      mark.style.setProperty("display", curious ? "block" : "none", "important");
      mark.style.setProperty("opacity", curious ? "1" : "0", "important");
      var stageEl = hero.querySelector(".pf-avatar-stage");
      var sb = stageEl.getBoundingClientRect();
      var par = mark.offsetParent || stageEl;
      var pb = par.getBoundingClientRect();
      mark.style.setProperty("width", (sb.width * 0.24).toFixed(1) + "px", "important");
      mark.style.setProperty("height", "auto", "important");
      mark.style.setProperty("inset", "auto", "important");
      mark.style.setProperty("left", (sb.right - pb.left - sb.width * 0.26).toFixed(1) + "px", "important");
      mark.style.setProperty("right", "auto", "important");
      mark.style.setProperty("top", (sb.top - pb.top + sb.height * 0.02).toFixed(1) + "px", "important");
      mark.style.setProperty("bottom", "auto", "important");
      mark.style.setProperty("object-fit", "contain", "important");
    }
    if (bulb && curious) {
      bulb.classList.remove("pf-fx-on");
      bulb.style.setProperty("display", "none", "important");
    }
  }

  function apply() {
    if (window.innerWidth > W) { reset(); return; }
    var vw = window.innerWidth / 100;

    set(document.querySelector(".pf-topbar"), {
      height: (12.9 * vw).toFixed(1) + "px",
      padding: "0 8%",
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      "box-sizing": "border-box"
    });
    var talkPill = document.querySelector(".pf-nav-talk");
    var topbar = document.querySelector(".pf-topbar");
    if (talkPill && topbar && talkPill.parentElement !== topbar) topbar.appendChild(talkPill);
    if (talkPill) {
      set(talkPill, {
        display: "flex",
        "align-items": "center",
        "justify-content": "center",
        position: "absolute",
        right: "15vw",
        top: "50%",
        transform: "translateY(-50%)",
        height: (8.6 * vw).toFixed(1) + "px",
        padding: "0 " + (3.4 * vw).toFixed(1) + "px",
        "border-radius": "999px",
        "font-size": (3.2 * vw).toFixed(2) + "px",
        "margin": "0",
        "z-index": "4",
        overflow: "visible"
      });
      Array.prototype.forEach.call(talkPill.querySelectorAll("span"), function (sp) {
        set(sp, { "font-size": (3.2 * vw).toFixed(2) + "px" });
      });
      Array.prototype.forEach.call(talkPill.querySelectorAll("svg"), function (sv) {
        set(sv, { width: (3.6 * vw).toFixed(1) + "px", height: (3.6 * vw).toFixed(1) + "px" });
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll("main.file-card section, #root section, section"), function (sec) {
      set(sec, {
        width: "100%",
        "max-width": "100%",
        "min-width": "0",
        "margin-left": "0",
        "margin-right": "0",
        "box-sizing": "border-box",
        "padding-left": "8%",
        "padding-right": "8%",
        "background-color": "transparent"
      });
    });
    set(document.querySelector("main.file-card"), {
      padding: "0",
      width: "100%",
      "max-width": "100%",
      margin: "0",
      "box-sizing": "border-box"
    });

    set(document.querySelector(".pf-hero"), {
      "background-color": "transparent",
      "background-image": "none",
      "padding-top": (12.9 * vw).toFixed(1) + "px",
      "padding-bottom": "0",
      "padding-left": "8%",
      "padding-right": "8%",
      "min-height": "0",
      height: "auto",
      display: "flex",
      "flex-direction": "column"
    });

    var kick = document.querySelector(".pf-kicker");
    set(kick, {
      "font-size": (2.7 * vw).toFixed(2) + "px",
      "letter-spacing": "0.05em",
      "white-space": "nowrap",
      "margin-top": (4.6 * vw).toFixed(1) + "px",
      "margin-bottom": "0",
      position: "static",
      display: "block",
      width: "100%"
    });

    var qa = document.querySelector(".pf-qa");
    forceBreaks(qa);
    set(qa, {
      "margin-top": (4.3 * vw).toFixed(1) + "px",
      "line-height": "1.02",
      "letter-spacing": "-0.02em",
      width: "100%",
      "max-width": "100%"
    });
    fitHeading(qa);
    placeSwash(qa);

    set(document.querySelector(".pf-intro"), {
      "margin-top": (2.8 * vw).toFixed(1) + "px",
      "font-size": (3.2 * vw).toFixed(2) + "px",
      "line-height": "1.17",
      "max-width": "100%"
    });

    set(document.querySelector(".pf-hero-actions"), {
      "margin-top": (3.2 * vw).toFixed(1) + "px",
      display: "grid",
      "grid-template-columns": "1fr 1fr",
      gap: (1.7 * vw).toFixed(2) + "px",
      width: "100%"
    });

    set(document.querySelector(".pf-hero-actions .pf-btn-primary"), {
      "grid-column": "1 / -1",
      height: (9 * vw).toFixed(1) + "px",
      "min-height": "0",
      "max-height": "none",
      "border-radius": "999px",
      "font-size": (3.4 * vw).toFixed(2) + "px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      width: "100%"
    });

    Array.prototype.forEach.call(document.querySelectorAll(".pf-hero-actions .pf-btn-ghost"), function (g) {
      set(g, {
        height: (8.6 * vw).toFixed(1) + "px",
        "min-height": "0",
        "max-height": "none",
        width: "100%",
        border: "1px solid rgba(244,239,236,0.28)",
        "border-left": "1px solid rgba(244,239,236,0.28)",
        "border-radius": "999px",
        background: "transparent",
        "box-shadow": "none",
        "font-size": (3.2 * vw).toFixed(2) + "px",
        display: "flex",
        "align-items": "center",
        "justify-content": "center",
        gap: (1.6 * vw).toFixed(2) + "px",
        padding: "0 " + (2 * vw).toFixed(1) + "px",
        "margin-left": "0"
      });
    });

    var stage = document.querySelector(".pf-avatar-stage");
    set(stage, {
      margin: (4.6 * vw).toFixed(1) + "px auto 0",
      width: (50 * vw).toFixed(1) + "px",
      "max-width": "210px",
      height: "auto",
      "aspect-ratio": "515 / 429",
      "min-height": "0",
      "max-height": "none",
      "z-index": "0",
      position: "relative",
      overflow: "hidden"
    });
    set(document.querySelector(".pf-hero-actions"), { "z-index": "3", position: "relative" });
    Array.prototype.forEach.call(
      document.querySelectorAll(".pf-avatar-stage .pf-avatar-parallax,.pf-avatar-stage .pf-avatar-tilt,.pf-avatar-stage .pf-avatar-idle"),
      function (n) {
        set(n, { transform: "none", width: "100%", height: "100%", left: "0", right: "0", top: "0", overflow: "hidden" });
      }
    );
    Array.prototype.forEach.call(document.querySelectorAll(".pf-avatar-stage img"), function (img) {
      set(img, { width: "100%", height: "100%", "object-fit": "cover", "border-radius": "0", transform: "none", top: "0", left: "0", position: "absolute" });
    });

    set(document.querySelector(".pf-hero .m19-talk, .m19-talk"), { display: "none" });
    set(document.querySelector(".m19-talk"), { display: "none" });
  }

  function reset() {
    [".pf-topbar",".pf-nav-talk",".pf-kicker",".pf-qa",".pf-intro",".pf-hero-actions",
     ".pf-hero-actions .pf-btn-primary",".pf-hero-actions .pf-btn-ghost",".pf-avatar-stage",
     ".pf-avatar-stage .pf-avatar-parallax,.pf-avatar-stage .pf-avatar-tilt,.pf-avatar-stage .pf-avatar-idle",
     ".pf-avatar-stage img",".pf-hero .m19-talk"].forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
        clear(el, PROPS);
      });
    });
  }

  var t;
  function run() {
    clearTimeout(t);
    t = setTimeout(function () {
      try { apply(); scrollFace(); } catch (e) {}
    }, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
  window.addEventListener("resize", run);
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      try { if (window.innerWidth <= W) scrollFace(); } catch (e) {}
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  var rt = document.getElementById("root");
  if (rt) rt.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("orientationchange", run);
  setTimeout(run, 600);
  setTimeout(run, 1600);
  setTimeout(run, 3200);
})();
