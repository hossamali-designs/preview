/* main-29 — phone contact section.
   - the avatar and its lightbulb come out of the section
   - the text moves up toward the top of the section
   - the three chips sit side by side in one row, labels allowed to wrap
   Phone only. Desktop untouched. */
(function () {
  var W = 899;

  var CSS = [
    "@media (max-width:899px){",
    "html body .pf-contact2 .pf-c2-head,html body .pf-contact2 .pf-c2-bulb{display:none!important}",
    "html body .pf-contact2{padding-top:0!important;margin-top:0!important}",
    "html body .pf-contact2 .pf-c2-panel{padding-top:2.5vw!important;margin-top:0!important}",
    "html body .pf-contact2 .pf-c2-chip-label{white-space:normal!important;font-size:2.9vw!important;line-height:1.15!important;text-align:left!important}",
    "html body .pf-contact2 .pf-c2-chip{flex:1 1 0!important;min-width:0!important}",
    "}"
  ].join("\n");
  var st = document.getElementById("m29css");
  if (st) st.remove();
  st = document.createElement("style");
  st.id = "m29css";
  st.textContent = CSS;
  document.head.appendChild(st);

  function chips() {
    if (window.innerWidth > W) return;
    var vw = window.innerWidth / 100;
    var labels = document.querySelectorAll(".pf-contact2 .pf-c2-chip-label");
    var rows = [];
    Array.prototype.forEach.call(labels, function (l) {
      var chip = l.closest(".pf-c2-chip") || l.parentElement;
      if (!chip) return;
      var row = chip.parentElement;
      if (row && rows.indexOf(row) < 0) rows.push(row);
    });
    rows.forEach(function (row) {
      row.style.setProperty("display", "flex", "important");
      row.style.setProperty("flex-wrap", "nowrap", "important");
      row.style.setProperty("align-items", "stretch", "important");
      row.style.setProperty("gap", (2 * vw).toFixed(1) + "px", "important");
      row.style.setProperty("width", "100%", "important");
      Array.prototype.forEach.call(row.children, function (c) {
        c.style.setProperty("flex", "1 1 0", "important");
        c.style.setProperty("min-width", "0", "important");
      });
    });
  }

  function run() {
    try { chips(); } catch (e) {}
  }

  run();
  setInterval(run, 600);
  window.addEventListener("resize", run);
  setTimeout(run, 900);
  setTimeout(run, 2400);
})();
