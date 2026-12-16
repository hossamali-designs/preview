/* main-28 — phone: his real icon set in the services list, and the 360° graphic whole.
   - the 360° badge (ic-19) was drawn 80px wide inside a 57x34 box and got clipped;
     it now sits in a square box, contained, with its ring and tail intact
   - Photo Manipulation & Compositing was using the stacked-panels glyph (ic-17);
     it moves to the layers glyph (ic-03), the rest of the set already matches
   Phone only. Desktop untouched. */
(function () {
  var W = 899;
  var BASE = "./assets/";

  var CSS = [
    "@media (max-width:899px){",
    "html body .pf-capability-num{width:16vw!important;height:16vw!important;min-width:0!important;min-height:0!important;display:block!important;margin:0 0 1.6vw!important;-webkit-mask-size:contain!important;mask-size:contain!important;-webkit-mask-repeat:no-repeat!important;mask-repeat:no-repeat!important;-webkit-mask-position:50% 50%!important;mask-position:50% 50%!important}",
    "html body #services .m15-ic{width:6.6vw!important;height:6.6vw!important;-webkit-mask-size:contain!important;mask-size:contain!important;-webkit-mask-repeat:no-repeat!important;mask-repeat:no-repeat!important;-webkit-mask-position:50% 50%!important;mask-position:50% 50%!important}",
    "}"
  ].join("\n");
  var st = document.getElementById("m28css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m28css";
  st.textContent = CSS;
  document.head.appendChild(st);

  var MAP = [
    { match: /Photo Manipulation/i, icon: "ic-03.svg" },
    { match: /Advertising/i, icon: "ic-14.svg" },
    { match: /Packaging/i, icon: "ic-15.svg" },
    { match: /Brand Identity/i, icon: "ic-18.svg" },
    { match: /3D Modeling/i, icon: "ic-16.svg" }
  ];

  function icons() {
    if (window.innerWidth > W) return;
    Array.prototype.forEach.call(document.querySelectorAll("#services .pf-service"), function (svc) {
      var name = (svc.querySelector(".pf-service-name") || {}).textContent || "";
      var i = svc.querySelector("i");
      if (!i) return;
      for (var k = 0; k < MAP.length; k++) {
        if (MAP[k].match.test(name)) {
          var url = "url(\"" + BASE + MAP[k].icon + "\")";
          if (i.style.getPropertyValue("-webkit-mask-image") !== url) {
            i.style.setProperty("-webkit-mask-image", url, "important");
            i.style.setProperty("mask-image", url, "important");
          }
          break;
        }
      }
    });
  }

  function num() {
    if (window.innerWidth > W) return;
    var vw = window.innerWidth / 100;
    Array.prototype.forEach.call(document.querySelectorAll(".pf-capability-num"), function (n) {
      var size = (16 * vw).toFixed(1) + "px";
      if (n.style.getPropertyValue("width") !== size) {
        n.style.setProperty("width", size, "important");
        n.style.setProperty("height", size, "important");
        n.style.setProperty("-webkit-mask-size", "contain", "important");
        n.style.setProperty("mask-size", "contain", "important");
        n.style.setProperty("-webkit-mask-repeat", "no-repeat", "important");
        n.style.setProperty("mask-repeat", "no-repeat", "important");
        n.style.setProperty("-webkit-mask-position", "50% 50%", "important");
        n.style.setProperty("mask-position", "50% 50%", "important");
      }
    });
  }

  function run() {
    try { icons(); num(); } catch (e) {}
  }

  run();
  setInterval(run, 700);
  window.addEventListener("resize", run);
  setTimeout(run, 900);
  setTimeout(run, 2400);
})();
