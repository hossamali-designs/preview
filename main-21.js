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
    var cs = getComputedStyle(qa);
    var probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;font-size:100px;font-family:" +
      cs.fontFamily + ";font-weight:" + cs.fontWeight + ";letter-spacing:-0.02em";
    probe.textContent = "impossible to ignore.";
    document.body.appendChild(probe);
    var per = probe.getBoundingClientRect().width / 100;
    probe.remove();
    var size = per > 0 ? (col * 0.99) / per : 9 * vw;
    var cap = 9.6 * vw;
    if (size > cap) size = cap;
    qa.style.setProperty("font-size", size.toFixed(2) + "px", "important");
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
    set(document.querySelector(".pf-nav-talk"), { display: "none" });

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
    set(qa, {
      "margin-top": (4.3 * vw).toFixed(1) + "px",
      "line-height": "1.02",
      "letter-spacing": "-0.02em",
      width: "100%",
      "max-width": "100%"
    });
    fitHeading(qa);

    set(document.querySelector(".pf-intro"), {
      "margin-top": (3.2 * vw).toFixed(1) + "px",
      "font-size": (3.2 * vw).toFixed(2) + "px",
      "line-height": "1.17",
      "max-width": "100%"
    });

    set(document.querySelector(".pf-hero-actions"), {
      "margin-top": (3.8 * vw).toFixed(1) + "px",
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
      margin: (3.1 * vw).toFixed(1) + "px auto 0",
      width: (71.5 * vw).toFixed(1) + "px",
      height: "auto",
      "aspect-ratio": "515 / 429",
      "min-height": "0",
      "max-height": "none",
      "max-width": "none",
      overflow: "visible"
    });
    Array.prototype.forEach.call(
      document.querySelectorAll(".pf-avatar-stage .pf-avatar-parallax,.pf-avatar-stage .pf-avatar-tilt,.pf-avatar-stage .pf-avatar-idle"),
      function (n) {
        set(n, { transform: "none", width: "100%", height: "100%", left: "0", right: "0", overflow: "visible" });
      }
    );
    Array.prototype.forEach.call(document.querySelectorAll(".pf-avatar-stage img"), function (img) {
      set(img, { width: "100%", height: "100%", "object-fit": "cover", "border-radius": "0" });
    });

    set(document.querySelector(".pf-hero .m19-talk"), {
      margin: (7.7 * vw).toFixed(1) + "px auto " + (4.1 * vw).toFixed(1) + "px",
      width: (33 * vw).toFixed(1) + "px",
      "min-width": "0",
      "max-width": "180px",
      height: (9.3 * vw).toFixed(1) + "px",
      "min-height": "0",
      "max-height": "none",
      "border-radius": "999px",
      "font-size": (3.4 * vw).toFixed(2) + "px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center"
    });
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
      try { apply(); } catch (e) {}
    }, 80);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
  window.addEventListener("resize", run);
  window.addEventListener("orientationchange", run);
  setTimeout(run, 600);
  setTimeout(run, 1600);
})();
