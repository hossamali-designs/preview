/* phone: Core Services in the order of his mock, and his lightbulb on step 02 */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(1){order:1!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(2){order:4!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(3){order:2!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(4){order:5!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(5){order:3!important}",
    "  html body .pf #process .pf-step>.m15-ic.m18-ic{-webkit-mask-size:210%!important;mask-size:210%!important;-webkit-mask-position:center!important;mask-position:center!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m18");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m18";
  s.textContent = CSS;
  document.head.appendChild(s);

  function bulb() {
    if (!window.matchMedia("(max-width:899px)").matches) return;
    var steps = document.querySelectorAll("#process .pf-step");
    if (steps.length < 2) return;
    var step = steps[1];
    if (!step || step.querySelector(":scope > .m18-ic")) return;
    var i = document.createElement("i");
    i.className = "m15-ic m18-ic";
    var u = 'url("/preview/assets/ic-05.svg")';
    i.style.setProperty("-webkit-mask-image", u);
    i.style.setProperty("mask-image", u);
    step.insertBefore(i, step.firstChild);
  }
  bulb();
  if (window.MutationObserver) new MutationObserver(bulb).observe(document.body, { childList: true, subtree: true });
  setInterval(bulb, 1200);
})();
