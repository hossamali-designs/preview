/* phone: one side padding across the page, hero measured to his mock, brands shown once each */
(function () {
  var CSS = [
    "@media (max-width:899px){",
    "  html body .pf{padding-left:30px!important;padding-right:30px!important}",
    "  html body .pf #pf-sky,html body .pf #brands,html body .pf #services,html body .pf #process,html body .pf #work,html body .pf #about,html body .pf #contact,html body .pf .file-group,html body .pf section{padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important}",
    "  html body .pf .pf-hero{padding-top:64px!important;padding-bottom:36px!important}",
    "  html body .pf .pf-hero .pf-kicker{font-size:10.5px!important;line-height:1.25!important;letter-spacing:.2em!important;margin:0 0 16px!important}",
    "  html body .pf .pf-hero .pf-qa{font-size:36px!important;line-height:1.06!important;margin:0!important}",
    "  html body .pf .pf-hero .pf-intro{font-size:14.5px!important;line-height:1.5!important;margin:14px 0 0!important}",
    "  html body .pf .pf-hero .pf-hero-actions{margin:18px 0 0!important;gap:10px!important}",
    "  html body .pf .pf-hero .pf-hero-actions>.pf-btn{height:36px!important;min-height:36px!important;border-radius:999px!important;font-size:14px!important;padding:0 16px!important;display:flex!important;align-items:center!important;justify-content:center!important}",
    "  html body .pf .pf-hero .pf-hero-actions>.pf-btn-ghost{height:34px!important;min-height:34px!important;font-size:13.5px!important}",
    "  html body .pf .pf-hero .pf-avatar-stage{margin:16px 0 0!important}",
    "  html body .pf .pf-hero .pf-avatar-stage>.pf-avatar-parallax{width:100%!important;height:auto!important;aspect-ratio:331/240!important}",
    "  html body .pf .pf-hero>.m19-talk{width:134px!important;min-width:134px!important;max-width:134px!important;height:36px!important;min-height:36px!important;margin:32px auto 0!important;padding:0 18px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;border-radius:999px!important;font-size:14px!important}",
    "  html body .pf .pf-brandtrack .pf-brandcell:nth-child(n+19){display:none!important}",
    "}"
  ].join("\n");
  var s = document.getElementById("m20");
  if (s) s.remove();
  s = document.createElement("style");
  s.id = "m20";
  s.textContent = CSS;
  document.head.appendChild(s);
})();
