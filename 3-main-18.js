/* phone: Core Services in the order of his mock (Advertising, Packaging, 3D, Photo, Brand) */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(1){order:1!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(2){order:4!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(3){order:2!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(4){order:5!important}",
    "  html body .pf #services .pf-services>.pf-reveal:nth-child(5){order:3!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m18");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m18";
  s.textContent = CSS;
  document.head.appendChild(s);
})();
