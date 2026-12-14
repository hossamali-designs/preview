/* main-3.js - the Contact panel's four-step brief.

   nav.js builds the panel (.pf-c2-right) with step 1 in it: the six tiles, the
   progress bar and the Next button. This file adds steps 2 to 4, the validation,
   the WhatsApp hand-off and the confirmation state, and wires the Next and Back
   buttons. It only touches the inside of .pf-c2-right and uses the section's own
   class names, so the flow reads as one panel rather than a form bolted on.

   Nothing here talks to a server: the brief is plain text, handed to WhatsApp with
   the visitor's own client. */
(function () {
  'use strict';

  var WA = 'https://wa.me/201289656044?text=';
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var TITLES = {
    1: ['What do you need?', 'Choose one or more to get started.'],
    2: ['Tell me about it', 'A sentence or two is plenty to start.'],
    3: ['When do you need it?', 'Pick the window that fits best.'],
    4: ['How do I reach you?', 'So the proposal reaches the right inbox.'],
    done: ['Your brief is ready.', "WhatsApp opened in a new tab. Press send there and I'll take it from there."]
  };

  var TIMELINES = ['ASAP', 'Within 2-4 weeks', 'Within 1-3 months', 'Flexible'];

  var ERR = {
    pick: 'Pick at least one thing you need.',
    details: 'Tell me a little about your project (a sentence or two is enough).',
    timeline: 'Pick the timeline that fits best.',
    name: 'Your name helps me say hi properly.',
    email: 'That email does not look right. Mind checking it?',
  };

  var FIELDS = {
    2: '<div class="pf-c2-fgrp">' +
         '<label class="pf-c2-flabel" for="pf-c3-details">Project details</label>' +
         '<textarea id="pf-c3-details" class="pf-c2-field pf-c2-area" rows="3" placeholder="What are you building, and what should it achieve?"></textarea>' +
       '</div>' +
       '<div class="pf-c2-fgrp">' +
         '<label class="pf-c2-flabel" for="pf-c3-budget">Budget <span>optional</span></label>' +
         '<input id="pf-c3-budget" class="pf-c2-field" type="text" autocomplete="off" placeholder="A range is fine">' +
       '</div>',
    3: '<div class="pf-c2-pills">' +
         TIMELINES.map(function (x) {
           return '<button class="pf-c2-tile" type="button" data-c3-val="' + x + '">' +
             '<span class="pf-c2-tile-label">' + x + '</span>' +
             '<span class="pf-c2-tick">\u2713</span></button>';
         }).join('') +
       '</div>',
    4: '<div class="pf-c2-row">' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-name">Name</label>' +
           '<input id="pf-c3-name" class="pf-c2-field" type="text" autocomplete="name" placeholder="Your name">' +
         '</div>' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-email">Email</label>' +
           '<input id="pf-c3-email" class="pf-c2-field" type="email" autocomplete="email" placeholder="you@company.com">' +
         '</div>' +
       '</div>' +
       '<div class="pf-c2-fgrp">' +
         '<label class="pf-c2-flabel" for="pf-c3-company">Company <span>optional</span></label>' +
         '<input id="pf-c3-company" class="pf-c2-field" type="text" autocomplete="organization" placeholder="Company name">' +
       '</div>',
    done: '<div class="pf-c2-summary"></div>'
  };

  var ARROW_LEFT = 'M14 8H3M7 3.5 2.5 8 7 12.5';

  var step = 1;
  var brief = '';
  var lastUrl = '';
  var wired = null;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function byId(id) { return document.getElementById(id); }

  function value(id) {
    var e = byId(id);
    return e ? String(e.value || '') : '';
  }

  function svgIcon(d) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 16 16');
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.7');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
    s.appendChild(p);
    return s;
  }

  /* ---- what the visitor chose ---- */

  function chosenTypes() {
    var out = [];
    var labels = document.querySelectorAll('.pf-c2-tiles .pf-c2-tile.is-on .pf-c2-tile-label');
    for (var i = 0; i < labels.length; i++) out.push(labels[i].textContent.trim());
    return out;
  }

  function chosenTimeline() {
    var on = document.querySelector('.pf-c2-pills .pf-c2-tile.is-on .pf-c2-tile-label');
    return on ? on.textContent.trim() : '';
  }

  /* ---- validation: Next always answers, it just does not move on ---- */

  function validate(n) {
    if (n === 1) {
      if (!chosenTypes().length) return { msg: ERR.pick };
    }
    if (n === 2) {
      if (value('pf-c3-details').trim().length < 10) return { msg: ERR.details, ids: ['pf-c3-details'] };
    }
    if (n === 3) {
      if (!chosenTimeline()) return { msg: ERR.timeline };
    }
    if (n === 4) {
      if (value('pf-c3-name').trim().length < 2) return { msg: ERR.name, ids: ['pf-c3-name'] };
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value('pf-c3-email').trim())) return { msg: ERR.email, ids: ['pf-c3-email'] };
    }
    return null;
  }

  function clearError(right) {
    var p = right.querySelectorAll('.pf-c2-error');
    for (var i = 0; i < p.length; i++) { p[i].classList.remove('is-on'); p[i].textContent = ''; }
    var bad = right.querySelectorAll('.pf-c2-field.is-invalid');
    for (var j = 0; j < bad.length; j++) bad[j].classList.remove('is-invalid');
  }

  function showError(right, n, res) {
    var host = n === 1 ? right.querySelector('.pf-c2-error-1') : right.querySelector('.pf-c2-body[data-c3="' + n + '"] .pf-c2-error');
    if (host) { host.textContent = res.msg; host.classList.add('is-on'); }
    if (res.ids) {
      for (var i = 0; i < res.ids.length; i++) {
        var f = byId(res.ids[i]);
        if (f) f.classList.add('is-invalid');
      }
      var first = res.ids.length ? byId(res.ids[0]) : null;
      if (first && first.focus) first.focus();
    }
  }

  /* ---- the brief ---- */

  function buildBrief() {
    var types = chosenTypes().join(', ');
    var lines = [
      'New project enquiry from the website',
      '',
      'Project type: ' + types,
      '',
      'Project details:',
      value('pf-c3-details').trim(),
      '',
      'Budget: ' + (value('pf-c3-budget').trim() || 'Not specified'),
      'Timeline: ' + chosenTimeline(),
      '',
      'Name: ' + value('pf-c3-name').trim(),
      'Email: ' + value('pf-c3-email').trim()
    ];
    var company = value('pf-c3-company').trim();
    if (company) lines.push('Company: ' + company);
    return lines.join('\n');
  }

  function fillSummary(right) {
    var box = right.querySelector('.pf-c2-summary');
    if (!box) return;
    var rows = [
      ['Need', chosenTypes().join(', ')],
      ['Timeline', chosenTimeline()],
      ['From', value('pf-c3-name').trim() + ' \u00b7 ' + value('pf-c3-email').trim() +
        (value('pf-c3-company').trim() ? ' \u00b7 ' + value('pf-c3-company').trim() : '')]
    ];
    box.textContent = '';
    for (var i = 0; i < rows.length; i++) {
      var row = el('div', 'pf-c2-sumrow');
      row.appendChild(el('span', null, rows[i][0]));
      row.appendChild(el('p', null, rows[i][1]));
      box.appendChild(row);
    }
  }

  /* ---- moving between steps ---- */

  function setStep(right, n) {
    step = n;
    right.setAttribute('data-c3step', String(n));

    var label = right.querySelector('.pf-c2-step');
    var h3 = right.querySelector('.pf-c2-h3');
    var sub = right.querySelector('.pf-c2-sub');
    var t = TITLES[n];
    if (label) label.textContent = n === 'done' ? 'BRIEF SENT' : 'STEP ' + n + ' OF 4';
    if (h3) h3.textContent = t[0];
    if (sub) sub.textContent = t[1];

    var cols = right.querySelectorAll('.pf-c2-progcol');
    var cur = n === 'done' ? cols.length : n;
    for (var i = 0; i < cols.length; i++) {
      var k = i + 1;
      cols[i].classList.toggle('is-done', k <= cur);
      cols[i].classList.toggle('is-on', n === 'done' ? true : k === cur);
    }

    var next = right.querySelector('.pf-c2-next');
    var back = right.querySelector('.pf-c2-back');
    var copy = right.querySelector('.pf-c2-copy');
    var notsure = right.querySelector('.pf-c2-notsure');
    var nextLabel = next ? next.querySelector('span') : null;
    if (nextLabel) nextLabel.textContent = (n === 4 || n === 'done') ? 'Send' : 'Next Step';
    if (next) {
      next.style.display = n === 'done' ? 'none' : '';
      if (n === 4) {
        next.setAttribute('data-goatcounter-click', 'click-send-brief-panel');
        next.setAttribute('data-goatcounter-title', 'Send the brief from the contact panel');
      } else {
        next.removeAttribute('data-goatcounter-click');
        next.removeAttribute('data-goatcounter-title');
      }
    }
    if (back) back.style.display = (n === 1 || n === 'done') ? 'none' : '';
    if (copy) copy.style.display = n === 'done' ? '' : 'none';
    if (notsure) {
      if (n === 'done') {
        notsure.textContent = 'Open WhatsApp again';
        notsure.href = lastUrl || notsure.getAttribute('data-c3-href') || notsure.href;
      } else {
        notsure.textContent = 'Not sure? Let\u2019s talk directly.';
        var orig = notsure.getAttribute('data-c3-href');
        if (orig) notsure.href = orig;
      }
    }
    clearError(right);
  }

  function goNext(right) {
    var res = validate(step);
    if (res) { showError(right, step, res); return; }
    if (step === 4) { send(right); return; }
    setStep(right, step + 1);
  }

  function goBack(right) {
    if (step > 1) setStep(right, step - 1);
  }

  function send(right) {
    brief = buildBrief();
    lastUrl = WA + encodeURIComponent(brief);
    fillSummary(right);
    setStep(right, 'done');
    window.open(lastUrl, '_blank', 'noopener');
  }

  function copyBrief(right) {
    var done = function (ok) {
      var b = right.querySelector('.pf-c2-copy');
      if (!b) return;
      b.textContent = ok ? 'Copied' : 'Copy failed';
      setTimeout(function () { b.textContent = 'Copy my brief'; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(brief).then(function () { done(true); }, function () { done(false); });
    } else {
      done(false);
    }
  }

  /* ---- the Email pill and the "Email me at" line ----
     A mailto: link opens a blank page on a machine with no mail client set up,
     which is what happened on his. Send both to Gmail's compose window instead,
     addressed and ready to type in. */
  var MAIL = 'https://mail.google.com/mail/?view=cm&fs=1&to=hoossamaly44@gmail.com';

  function useGmail(right) {
    var links = right.querySelectorAll('a[href^="mailto:"]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', MAIL);
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener');
    }
  }

  /* ---- the left column's own grid ----
     The heading's text edges are the column's edges: the red dash sits right
     after "HAVE A PROJECT IN MIND?", and the three cards below share the
     heading's left and right edges. Measured from the live text, so it stays
     true if the copy or the font changes. */
  function alignLeftColumn(right) {
    if (window.innerWidth < 900) return;
    var panel = right.parentNode;
    if (!panel || !panel.querySelector) return;
    var title = panel.querySelector('.pf-c2-title');
    var chips = panel.querySelector('.pf-c2-chips');
    var kick = panel.querySelector('.pf-c2-kicker');
    var rule = panel.querySelector('.pf-c2-rule');
    if (!panel || !title || !chips) return;
    var pr = panel.getBoundingClientRect();
    var sc = pr.width / parseFloat(getComputedStyle(panel).width);
    if (!sc || !isFinite(sc)) return;
    var minL = Infinity, maxR = -Infinity;
    var w = document.createTreeWalker(title, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (!n.textContent || !n.textContent.trim()) continue;
      var rg = document.createRange();
      rg.selectNodeContents(n);
      var rr = rg.getBoundingClientRect();
      if (!rr.width) continue;
      if (rr.left < minL) minL = rr.left;
      if (rr.right > maxR) maxR = rr.right;
    }
    if (!isFinite(minL) || maxR <= minL) return;
    chips.style.setProperty('left', ((minL - pr.left) / sc).toFixed(1) + 'px', 'important');
    chips.style.setProperty('right', 'auto', 'important');
    chips.style.setProperty('width', ((maxR - minL) / sc).toFixed(1) + 'px', 'important');
    if (kick && rule) {
      var kr = kick.getBoundingClientRect();
      rule.style.setProperty('left', (((kr.right - pr.left) / sc) + 16).toFixed(1) + 'px', 'important');
    }
  }

  /* ---- build ---- */

  function init(right) {
    wired = right;
    right.setAttribute('data-c3step', '1');
    useGmail(right);

    var nextrow = right.querySelector('.pf-c2-nextrow');
    var next = right.querySelector('.pf-c2-next');
    var notsure = right.querySelector('.pf-c2-notsure');
    if (!nextrow || !next) return false;

    if (notsure) notsure.setAttribute('data-c3-href', notsure.getAttribute('href') || '');

    /* step bodies */
    [2, 3, 4, 'done'].forEach(function (n) {
      var body = el('div', 'pf-c2-body');
      body.setAttribute('data-c3', String(n));
      body.innerHTML = FIELDS[n];
      var err = el('p', 'pf-c2-error');
      err.setAttribute('aria-live', 'polite');
      body.appendChild(err);
      right.appendChild(body);
    });

    /* step 1 keeps the tiles, so its message sits in the gap under them */
    var err1 = el('p', 'pf-c2-error pf-c2-error-1');
    err1.setAttribute('aria-live', 'polite');
    right.appendChild(err1);

    /* Back, on the left of Next, from step 2 on */
    var back = el('button', 'pf-c2-back');
    back.type = 'button';
    back.appendChild(svgIcon(ARROW_LEFT));
    back.appendChild(el('span', null, 'Back'));
    nextrow.insertBefore(back, next);
    back.style.display = 'none';

    /* Copy my brief, in Next's place once the brief is sent */
    var copy = el('button', 'pf-c2-copy');
    copy.type = 'button';
    copy.textContent = 'Copy my brief';
    nextrow.insertBefore(copy, next.nextSibling);
    copy.style.display = 'none';

    next.addEventListener('click', function () { goNext(right); });
    back.addEventListener('click', function () { goBack(right); });
    copy.addEventListener('click', function () { copyBrief(right); });

    /* typing clears the message it caused */
    var fields = right.querySelectorAll('.pf-c2-field');
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', function () {
        this.classList.remove('is-invalid');
        var e = right.querySelector('.pf-c2-error.is-on');
        if (e) { e.classList.remove('is-on'); e.textContent = ''; }
      });
    }

    var pills = right.querySelectorAll('.pf-c2-pills .pf-c2-tile');
    for (var q = 0; q < pills.length; q++) {
      pills[q].addEventListener('click', function () {
        var all = right.querySelectorAll('.pf-c2-pills .pf-c2-tile');
        for (var r = 0; r < all.length; r++) all[r].classList.remove('is-on');
        this.classList.add('is-on');
        var e = right.querySelector('.pf-c2-body[data-c3="3"] .pf-c2-error');
        if (e) { e.classList.remove('is-on'); e.textContent = ''; }
      });
    }

    var tiles = right.querySelectorAll('.pf-c2-tile');
    for (var j = 0; j < tiles.length; j++) {
      tiles[j].addEventListener('click', function () {
        var e = right.querySelector('.pf-c2-error.is-on');
        if (e) { e.classList.remove('is-on'); e.textContent = ''; }
      });
    }

    setStep(right, 1);

    alignLeftColumn(right);
    setTimeout(function () { alignLeftColumn(right); }, 400);
    setTimeout(function () { alignLeftColumn(right); }, 1600);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { alignLeftColumn(right); });
    window.addEventListener('resize', function () { alignLeftColumn(right); });

    return true;
  }

  function tick() {
    var right = document.querySelector('.pf-c2-right');
    if (!right) return;
    if (wired === right && right.getAttribute('data-c3') === '1') return;
    right.setAttribute('data-c3', '1');
    init(right);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
  var n = 0;
  var iv = setInterval(function () {
    var right = document.querySelector('.pf-c2-right');
    if (right && wired !== right) { tick(); n = 0; }
    else if (++n > 80) clearInterval(iv);
  }, 250);
})();

/* The contact panel's lightbulb springs out of the avatar's head once, when the
   panel first comes into view - the same pop the hero mark uses. */
(function () {
  function arm() {
    var bulb = document.querySelector('.pf-c2-bulb');
    if (!bulb) return false;
    if (bulb.getAttribute('data-c3-armed') === '1') return true;
    bulb.setAttribute('data-c3-armed', '1');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bulb.classList.add('pf-c3-in');
      return true;
    }
    if (!window.IntersectionObserver) { bulb.classList.add('pf-c3-in'); return true; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { bulb.classList.add('pf-c3-in'); io.disconnect(); }
      }
    }, { threshold: 0.25 });
    io.observe(bulb);
    return true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm);
  else arm();
  var n = 0;
  var iv = setInterval(function () { if (arm() || ++n > 120) clearInterval(iv); }, 250);
})();

/* Work carousel: the stage carries a 1.12 scale from main-3.css. The caption is
   counter-scaled by JS so it keeps the exact left edge and type size it had
   before the cards grew; the dots are centred, so CSS alone holds them. */
(function () {
  var S = 1.12;
  function fix() {
    var cav = document.querySelector('#work .pf-cav');
    if (!cav) return false;
    var foot = cav.querySelector('.pf-cav-foot');
    if (!foot || !foot.offsetWidth) return false;
    var cx = cav.clientWidth / 2;
    var x = foot.offsetLeft, w = foot.offsetWidth;
    var t = (x + w / 2 - cx) * (1 / S - 1);
    foot.style.transformOrigin = '50% 0';
    foot.style.transform = 'translateX(' + t.toFixed(2) + 'px) scale(' + (1 / S) + ')';
    return true;
  }
  function loop() {
    if (fix()) return;
    var n = 0, iv = setInterval(function () { if (fix() || ++n > 120) clearInterval(iv); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loop);
  else loop();
  window.addEventListener('resize', function () { setTimeout(fix, 120); });
})();

/* A refresh should land at the top of the page. Clicking Let's Talk or a nav
   link writes a hash (#contact), and a reload then kept that hash and jumped
   back down to that section. On a reload only, drop the hash and go to the top;
   a link opened with a hash on purpose still lands where it points. */
(function () {
  function scroller() {
    var e = document.querySelector('.pf-hero');
    while (e && e !== document.body) {
      var cs = getComputedStyle(e);
      if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 4) return e;
      e = e.parentElement;
    }
    return null;
  }
  function toTop() {
    var sc = scroller();
    if (sc) sc.scrollTop = 0;
    if (window.scrollY) window.scrollTo(0, 0);
  }
  try {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var reload = nav && nav.type === 'reload';
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (reload) {
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      toTop();
      [60, 200, 600, 1400, 2600].forEach(function (t) { setTimeout(toTop, t); });
    }
  } catch (e) {}
})();

/* Brand gallery, rebuilt from scratch Dec 14 2026 to the carousel reference:
   one row of equal 4:5 cards, 8% gaps, centred on the viewport and running past
   both edges so the neighbours are cut by the frame, the brand name above the
   row and the campaign block below it. The row spills outside the dialog on
   purpose. On a change the side cards fade out and the incoming card grows in.
   Nothing from the previous gallery build is reused. */
(function () {
  var row = null, track = null, srcs = [], at = -1, bgA = null, bgB = null, bgOn = null;
  var colorCache = {};
  var lastCi = null, lastOff = 0;

  function liveSrc(lb) {
    var i = lb.querySelector('.pf-lightbox-media > img');
    return i ? (i.getAttribute('src') || '') : '';
  }

  function onPhone(lb) {
    var al = lb.querySelector('.pf-album-m'), m = lb.querySelector('.pf-lightbox-media');
    return !!(al && getComputedStyle(al).display !== 'none' && m && getComputedStyle(m).display === 'none');
  }

  function ratio(el) {
    var im = el.firstChild;
    return (im && im.naturalWidth && im.naturalHeight) ? im.naturalWidth / im.naturalHeight : 1.25;
  }

  function zoomOf() {
    var pf = document.querySelector('.pf');
    var z = pf ? parseFloat(getComputedStyle(pf).zoom) : 1;
    return (z > 0) ? z : 1;
  }

  function build(lb) {
    /* the phone gallery is a different layout and keeps the album it has today */
    if (onPhone(lb)) { row = null; return; }
    var media = lb.querySelector('.pf-lightbox-media');
    var fig = media && media.closest('.pf-lightbox-figure');
    if (!media || !fig) return;
    srcs = [].map.call(lb.querySelectorAll('.pf-album-img'), function (i) { return i.getAttribute('src'); });
    if (srcs.length < 2) { row = null; return; }

    /* the brand name above the row */
    var cap = lb.querySelector('.pf-lightbox-caption');
    var name = cap && cap.querySelector('.pf-lightbox-name');
    var head = lb.querySelector('.pf-gx-head');
    if (!head) { head = document.createElement('div'); head.className = 'pf-gx-head'; }
    if (name && name.parentElement !== head) head.appendChild(name);
    if (head.parentElement !== fig) fig.insertBefore(head, media);

    /* the blurred artwork backdrop: two layers that cross-fade */
    var capEl = lb.querySelector('.pf-lightbox-caption');
    if (capEl) { capEl.removeAttribute('data-gx-h'); capEl.style.removeProperty('height'); }
    if (!bgA) {
      bgA = document.createElement('div'); bgA.className = 'pf-gx-bg';
      bgB = document.createElement('div'); bgB.className = 'pf-gx-bg';
      var first = srcs[Math.max(0, srcs.indexOf(liveSrc(lb)))];
      bgA.style.backgroundImage = glowFor(first);
      bgB.style.backgroundImage = glowFor(first);
      bgA.classList.add('on');
      bgOn = bgA;
      fig.insertBefore(bgB, fig.firstChild);
      fig.insertBefore(bgA, fig.firstChild);
      sizeBg();
    }

    /* one row of equal cards */
    var r = document.createElement('div');
    r.className = 'pf-gx-row';
    var tr = document.createElement('div');
    tr.className = 'pf-gx-track';
    for (var copy = 0; copy < 3; copy++) {
      srcs.forEach(function (src, i) {
        var c = document.createElement('div');
        c.className = 'pf-gx-card';
        c.setAttribute('data-i', String(i));
        c.setAttribute('data-copy', String(copy));
        var im = document.createElement('img');
        im.src = src; im.alt = ''; im.loading = 'eager';
        c.appendChild(im);
        tr.appendChild(c);
      });
    }
    r.appendChild(tr);
    media.appendChild(r);
    row = r;
    track = tr;

    /* arrows, in the dialog, placed in px at the screen edges */
    ['prev', 'next'].forEach(function (w) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-gx-arrow pf-gx-' + w;
      btn.setAttribute('aria-label', w === 'prev' ? 'Previous image' : 'Next image');
      btn.textContent = w === 'prev' ? '\u2039' : '\u203A';
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = lb.querySelector('.pf-gallery-nav .pf-' + w);
        if (t) t.click();
        soon(lb);
      });
      lb.appendChild(btn);
    });

    r.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.pf-gx-card');
      if (!c || !row) return;
      var i = +c.getAttribute('data-i');
      if (i === at) return;
      var n = srcs.length, d = i - at;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      var nav = lb.querySelector(d > 0 ? '.pf-gallery-nav .pf-next' : '.pf-gallery-nav .pf-prev');
      if (nav) { for (var k = 0; k < Math.abs(d); k++) nav.click(); }
      soon(lb);
    });

    at = Math.max(0, srcs.indexOf(liveSrc(lb)));
    srcs.forEach(avgColor);
    /* A box measured before its picture has decoded is the wrong shape, and a
       wrong shape is what crops or letterboxes a card. The deck stays hidden
       until every image in the album is ready, then it is measured once. */
    row.style.visibility = 'hidden';
    whenReady(lb, function () {
      row.style.visibility = '';
      measure(media);
      order(lb);
      layout();
      paint();
      arrows(lb);
    });
  }

  function whenReady(lb, done) {
    var ims = lb.querySelectorAll('.pf-gx-card img'), left = ims.length, fired = false;
    function go() { if (!fired && --left <= 0) { fired = true; done(); } }
    if (!left) { done(); return; }
    for (var i = 0; i < ims.length; i++) {
      if (ims[i].complete && ims[i].naturalWidth) go();
      else { ims[i].addEventListener('load', go); ims[i].addEventListener('error', go); }
    }
  }

  /* The album keeps the order React already has: it is the order the counter
     counts in, it never changes, and no step or wrap can reshuffle it. Cards are
     never re-sorted, re-keyed or re-ordered after the deck is built. */
  function order(lb) {
    if (!row) return;
    var first = [].slice.call(track.children, 0, srcs.length);
    srcs = first.map(function (k) { return k.firstChild.getAttribute('src'); });
    at = Math.max(0, srcs.indexOf(liveSrc(lb)));
    paint();
    measure(row.parentElement);
  }

  /* Every card is its own size: the image's own ratio, fitted once into the
     box the gallery leaves, and then never touched again. A card keeps that
     size whatever role it plays, so a step only ever moves transforms - which
     is also why the motion is identical in every album, whatever the ratios. */
  function measure(media) {
    if (!row || !track || !media) return;
    var W = media.clientWidth, H = media.clientHeight;
    if (!W || !H) return;
    var maxW = Math.round(W * 0.94), maxH = Math.round(H * 0.94);
    /* One area for the whole album, and it is the largest area every image in
       that album can hold inside the frame: a 16:9 shot comes out wide and
       short, a 4:5 shot narrow and tall, and all of them carry the same weight.
       Nothing is ever clamped afterwards, so no card can come out smaller than
       its neighbours and nothing is ever scaled or cropped. */
    var n = srcs.length, A = Infinity, rs = [];
    for (var i = 0; i < n; i++) {
      var r = ratio(track.children[i]);
      rs.push(r);
      A = Math.min(A, maxH * maxH * r, (maxW * maxW) / r);
    }
    if (!isFinite(A) || A <= 0) return;
    for (var j = 0; j < n; j++) {
      var w = Math.round(Math.sqrt(A * rs[j])), h = Math.round(Math.sqrt(A / rs[j]));
      var gap = Math.round(w * 0.08) + 'px';
      for (var c = 0; c < 3; c++) {
        var k = track.children[c * n + j];
        if (!k) continue;
        if (k.style.width !== w + 'px') { k.style.width = w + 'px'; k.style.height = h + 'px'; }
        k.style.marginRight = gap;
      }
    }
    place();
  }

  function layout() {
    if (!row) return;
    var k0 = track && track.children[0];
    if (!k0 || !k0.style.width) { measure(row.parentElement); return; }
    place();
  }

  function place() {
    if (!row || !track) return;
    var n = srcs.length;
    if (!n) return;
    var cards = track.children, ci = n + (at < 0 ? 0 : at), off = 0;
    for (var i = 0; i < cards.length; i++) {
      var w = parseFloat(cards[i].style.width) || 0;
      var gap = parseFloat(cards[i].style.marginRight) || 0;
      if (i < ci) off += w + gap;
      else if (i === ci) off += w / 2;
      /* brightness only: a card keeps its own box and is never scaled */
      var d = ((i - ci) % n + n) % n;
      if (d > n / 2) d -= n;
      var a = Math.abs(d);
      var op = a === 0 ? 1 : (a === 1 ? 0.55 : (a === 2 ? 0.28 : 0));
      if (cards[i].style.opacity !== String(op)) cards[i].style.opacity = String(op);
      cards[i].style.zIndex = a === 0 ? '3' : (a === 1 ? '2' : '1');
    }
    var t = 'translate3d(' + (-Math.round(off)) + 'px,-50%,0)';
    if (track.style.transform !== t) track.style.transform = t;
    if (lastCi !== ci) {
      if (lastCi !== null) glowShift(off - lastOff);
      lastCi = ci;
    }
    lastOff = off;
  }

  /* The bloom starts where the arriving card is and eases to the middle with the
     same curve as the strip, so it travels with the artwork rather than sitting
     still under it. */
  function glowShift(px) {
    if (!bgOn || !px) return;
    var z = zoomOf(), dx = Math.round(px / z);
    /* the layer's transition is set !important in main-3.css, so the start
       position has to be pinned with an !important override and then released */
    bgOn.style.setProperty('transition', 'none', 'important');
    bgOn.style.transform = 'translate3d(' + dx + 'px,0,0)';
    void bgOn.offsetWidth;
    bgOn.style.removeProperty('transition');
    bgOn.style.transform = 'translate3d(0,0,0)';
  }

  /* the backdrop follows the active image, fading from the old one to the new
     with the same timing as the cards */
  function bgTo(src) {
    if (!bgA || !bgB || !bgOn) return;
    var off = (bgOn === bgA) ? bgB : bgA;
    off.style.backgroundImage = glowFor(src);
    off.classList.add('on');
    bgOn.classList.remove('on');
    bgOn = off;
  }

  /* a soft bloom of the artwork's own colour, not a blurred copy of the image */
  function glowFor(src) {
    var rgb = avgColor(src), top = Math.max(rgb[0], rgb[1], rgb[2]) || 1;
    var k = Math.min(1, 128 / top);
    rgb = [Math.round(rgb[0] * k), Math.round(rgb[1] * k), Math.round(rgb[2] * k)];
    var c = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',';
    return 'radial-gradient(ellipse 50% 50% at 50% 50%,' +
      c + '.92) 0%,' + c + '.46) 34%,' + c + '.16) 62%,' + c + '0) 88%)';
  }

  function swatch(im) {
    var c = document.createElement('canvas');
    c.width = 8; c.height = 8;
    var x = c.getContext('2d');
    x.drawImage(im, 0, 0, 8, 8);
    var d = x.getImageData(0, 0, 8, 8).data, r = 0, g = 0, b = 0, k = 0;
    for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; k++; }
    return [Math.round(r / k), Math.round(g / k), Math.round(b / k)];
  }

  function avgColor(src) {
    if (colorCache[src]) return colorCache[src];
    var fallback = [46, 38, 42];
    var dom = document.querySelector('.pf-gx-card img[src="' + src + '"]');
    if (dom && dom.naturalWidth) {
      try { colorCache[src] = swatch(dom); return colorCache[src]; } catch (e) {}
    }
    /* not decoded yet: read it off-screen, then recolour the live layer */
    var probe = new Image();
    probe.onload = function () {
      try {
        colorCache[src] = swatch(probe);
        if (bgOn && srcs[at] === src) bgOn.style.backgroundImage = glowFor(src);
      } catch (e) {}
    };
    probe.src = src;
    return fallback;
  }

  function paint() {
    if (!row) return;
    var cnt = document.querySelector('.pf-lightbox-count');
    if (cnt) cnt.textContent = (at + 1) + ' / ' + srcs.length;
  }

  /* the arrows sit at the screen edges, level with the middle of the row */
  function sizeBg() {
    if (!bgA) return;
    var z = zoomOf();
    var w = Math.ceil(window.innerWidth / z) + 'px', h = Math.ceil(window.innerHeight / z) + 'px';
    if (bgA.style.width !== w) { bgA.style.width = w; bgA.style.height = h; }
    if (bgB.style.width !== w) { bgB.style.width = w; bgB.style.height = h; }
  }

  function frame(lb) {
    var z = zoomOf();
    var W = window.innerWidth / z, H = window.innerHeight / z;
    var fig = lb.querySelector('.pf-lightbox-figure');
    var w = Math.round(W * 0.98), h = Math.round(H * 0.98);
    if (lb.getAttribute('data-gx-w') !== String(w)) {
      lb.setAttribute('data-gx-w', String(w));
      lb.style.setProperty('width', w + 'px', 'important');
      lb.style.setProperty('max-width', w + 'px', 'important');
      lb.style.setProperty('height', h + 'px', 'important');
      lb.style.setProperty('max-height', h + 'px', 'important');
    }
    if (fig && fig.getAttribute('data-gx-h') !== String(h)) {
      fig.setAttribute('data-gx-h', String(h));
      fig.style.setProperty('width', w + 'px', 'important');
      fig.style.setProperty('max-width', 'none', 'important');
      fig.style.setProperty('height', h + 'px', 'important');
      fig.style.setProperty('max-height', 'none', 'important');
    }
    var media = row ? row.parentElement : null;
    var mh = media ? media.clientHeight : 0;
    if (fig && mh) fig.style.setProperty('--pf-gx-ts', Math.round(mh * 0.05) + 'px');
    var cap = lb.querySelector('.pf-lightbox-caption');
    if (cap && !cap.getAttribute('data-gx-h')) {
      var ch = Math.ceil(cap.getBoundingClientRect().height / z);
      if (ch > 0) { cap.style.setProperty('height', ch + 'px', 'important'); cap.setAttribute('data-gx-h', String(ch)); }
    }
    return mh;
  }

  function arrows(lb) {
    if (!lb || !row) return;
    sizeBg();
    var z = zoomOf();
    var mh = frame(lb);
    var dlg = lb.getBoundingClientRect();
    var media = row.parentElement.getBoundingClientRect();
    var size = Math.round(mh * 0.14), pad = Math.round(mh * 0.045);
    var midY = (media.top + media.height / 2 - dlg.top) / z;
    var off = pad;
    var ar = lb.querySelectorAll('.pf-gx-arrow');
    for (var i = 0; i < ar.length; i++) {
      var a = ar[i];
      a.style.width = size + 'px';
      a.style.height = size + 'px';
      a.style.top = Math.round(midY - size / 2) + 'px';
      if (a.classList.contains('pf-gx-prev')) { a.style.left = off + 'px'; a.style.right = 'auto'; }
      else { a.style.right = off + 'px'; a.style.left = 'auto'; }
    }
  }

  function sync(lb) {
    if (!row || !row.isConnected) return;
    var i = srcs.indexOf(liveSrc(lb));
    if (i < 0) i = 0;
    if (i !== at) { at = i; paint(); bgTo(srcs[i]); }
    layout();
    arrows(lb);
  }

  function soon(lb) {
    setTimeout(function () {
      var l2 = document.querySelector('.pf-lightbox');
      if (l2 && row && row.isConnected) sync(l2);
    }, 30);
  }

  function tick() {
    var lb = document.querySelector('.pf-lightbox');
    /* the dialog can still be in the page after it closes: only the open one,
       and only the deck built inside it, counts */
    if (!lb || !lb.open) {
      if (row) { row = null; track = null; at = -1; bgA = null; bgB = null; bgOn = null; lastCi = null; lastOff = 0; }
      return;
    }
    if (!row || !row.isConnected || !lb.contains(row)) {
      row = null; track = null; bgA = null; bgB = null; bgOn = null; lastCi = null; lastOff = 0;
      if (lb.querySelector('.pf-album-img')) build(lb);
      if (!row) return;
    }
    sync(lb);
  }

  setInterval(tick, 120);
  window.addEventListener('resize', function () {
    var lb = document.querySelector('.pf-lightbox');
    if (!lb) return;
    if (row) measure(row.parentElement);
    sync(lb);
  });
})();
