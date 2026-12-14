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

/* Brand gallery deck. The lightbox is React's: one <img> whose src changes as
   you step through the project. This lays the project's whole image list out
   as a deck on top of it, keeps React's arrows and swipe as the only controls,
   and follows the src so the deck never disagrees with the counter. */
(function () {
  var deck = null, srcs = [], idx = -1;
  var CLS = ['pf-deck-c', 'pf-deck-r', 'pf-deck-l', 'pf-deck-fr', 'pf-deck-fl'];

  function liveSrc(lb) {
    var i = lb.querySelector('.pf-lightbox-media > img');
    return i ? (i.getAttribute('src') || '') : '';
  }

  function phoneMode(lb) {
    var al = lb.querySelector('.pf-album-m');
    var media = lb.querySelector('.pf-lightbox-media');
    return !!(al && getComputedStyle(al).display !== 'none' && media && getComputedStyle(media).display === 'none');
  }

  function build(lb) {
    var media = lb.querySelector('.pf-lightbox-media');
    var phone = phoneMode(lb);
    /* the phone gallery is a different layout and its deck is not built yet, so
       the phone keeps the album exactly as it is today */
    if (phone) { deck = null; return; }
    if (!media) return;
    srcs = [].map.call(lb.querySelectorAll('.pf-album-img'), function (i) { return i.getAttribute('src'); });
    if (srcs.length < 2) { deck = null; return; }
    var d = document.createElement('div');
    d.className = 'pf-deck';
    for (var i = 0; i < srcs.length; i++) {
      var c = document.createElement('div');
      c.className = 'pf-deck-card';
      c.setAttribute('data-i', i);
      var im = document.createElement('img');
      im.src = srcs[i];
      im.alt = '';
      im.loading = 'eager';
      c.appendChild(im);
      d.appendChild(c);
    }
    if (phone) {
      media.classList.add('pf-deck-phone');
      var cnt = document.createElement('div');
      cnt.className = 'pf-deck-count';
      media.appendChild(d);
      media.appendChild(cnt);
      deck = d;
      var sx = null;
      media.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      media.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      }, { passive: true });
      media.addEventListener('click', function (e) {
        var c = e.target.closest && e.target.closest('.pf-deck-card');
        if (!c || !deck) return;
        var i = +c.getAttribute('data-i');
        if (i !== idx) { idx = i; paint(); }
      });
      idx = 0;
      size(media);
      paint();
      return;
    }
    media.appendChild(d);
    deck = d;
    ['prev', 'next'].forEach(function (which) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-deck-arrow pf-deck-' + which;
      btn.setAttribute('aria-label', which === 'prev' ? 'Previous image' : 'Next image');
      btn.textContent = which === 'prev' ? '\u2039' : '\u203A';
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var t = lb.querySelector('.pf-gallery-nav .pf-' + which);
        if (t) t.click();
        syncSoon(lb);
      });
      lb.appendChild(btn);
    });
    placeArrows(lb);
    var cnt0 = lb.querySelector('.pf-lightbox-count');
    var cap = lb.querySelector('.pf-lightbox-caption');
    if (cnt0 && cap && !cap.contains(cnt0)) cap.appendChild(cnt0);
    media.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.pf-deck-card');
      if (!c || !deck) return;
      var i = +c.getAttribute('data-i');
      if (i === idx) return;
      var nav = lb.querySelector(i > idx ? '.pf-gallery-nav .pf-next' : '.pf-gallery-nav .pf-prev');
      if (nav) nav.click();
      syncSoon(lb);
    });
    size(media);
    orderByRatio(lb);
  }

  /* the info block is measured first and its height is reserved, so the deck
     only ever gets what is left of the dialog: a tall portrait can never push
     the tags, campaign line or credits out of the frame */
  function budget(media, phone) {
    var fig = media.closest('.pf-lightbox-figure');
    var cap = fig ? fig.querySelector('.pf-lightbox-caption') : null;
    var capH = cap ? Math.ceil(cap.getBoundingClientRect().height) : 0;
    var figH = fig ? fig.clientHeight : media.clientHeight + capH;
    var availH = Math.max(120, figH - capH - 10 - 12);
    var mw = media.clientWidth;
    return {
      maxW: Math.round(mw * (phone ? 0.92 : 0.96)),
      maxH: Math.round(availH * 0.99)
    };
  }

  function ratioOf(el) {
    var im = el && el.firstChild;
    return (im && im.naturalWidth && im.naturalHeight) ? im.naturalWidth / im.naturalHeight : 1.5;
  }

  /* Every card keeps ONE box, sized to its own image ratio at the largest size
     the gallery allows: nothing is cropped, nothing is letterboxed, and a card
     never changes size while the row moves. Which card is active is expressed
     as a transform only, so a step is one smooth slide. */
  function fitBoxes(media) {
    if (!deck) return;
    var kids = deck.children, n = kids.length;
    if (!n) return;
    var W = media.clientWidth;
    if (!W) return;
    var maxH = budget(media, false).maxH;
    for (var i = 0; i < n; i++) {
      var k = kids[i], r = ratioOf(k);
      var w = Math.min(Math.round(W * 0.76), Math.round(maxH * r));
      var h = Math.round(w / r);
      if (k.style.width !== w + 'px') k.style.width = w + 'px';
      if (k.style.height !== h + 'px') k.style.height = h + 'px';
    }
    place(media);
  }

  /* The row: the active card centred at full size, the two beside it one step
     down and slid out until they meet the gallery edge (or sit just beside the
     active card when the album is portrait and there is room), everything else
     parked behind them. Mirrored, so both sides always move by the same amount. */
  function place(media) {
    if (!deck) return;
    var kids = deck.children, n = kids.length;
    if (!n) return;
    var W = media.clientWidth;
    if (!W) return;
    var ci = idx < 0 ? 0 : idx;
    var cw = parseFloat(kids[ci].style.width) || Math.round(W * 0.76);
    var gap = Math.round(W * 0.022);
    var S = 0.9;
    for (var i = 0; i < n; i++) {
      var k = kids[i], w = parseFloat(k.style.width) || cw;
      var d = i - ci;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      var x = 0, s = 1, op = 1;
      if (d !== 0) {
        s = S;
        var sw = w * S;
        var want = cw / 2 + gap + sw / 2;         /* just clear of the active card */
        var edge = Math.max(0, W / 2 - sw / 2);   /* outer edge on the gallery edge */
        var step = Math.abs(d) === 1 ? Math.min(want, edge) : Math.round(cw / 2 + gap + sw);
        x = (d < 0 ? -1 : 1) * Math.round(step);
        op = Math.abs(d) === 1 ? 0.42 : 0;
      }
      var t = 'translate(-50%,-50%) translate3d(' + x + 'px,0,0) scale(' + s + ')';
      if (k.style.transform !== t) k.style.transform = t;
      if (k.style.opacity !== String(op)) k.style.opacity = String(op);
    }
  }

  /* the arrows live inside the dialog (it is the top layer, so nothing can
     cover them) and are placed in px just outside its left and right edges, at
     its mid height: mirrored by construction, so neither can ever be off-screen
     or hidden behind a card. */
  function placeArrows(lb) {
    if (!lb) return;
    var size = 68, gap = 12, off = -(size + gap);
    var ar = lb.querySelectorAll('.pf-deck-arrow');
    for (var i = 0; i < ar.length; i++) {
      var a = ar[i];
      a.style.width = size + 'px';
      a.style.height = size + 'px';
      a.style.marginTop = (-size / 2) + 'px';
      if (a.classList.contains('pf-deck-prev')) { a.style.left = off + 'px'; a.style.right = 'auto'; }
      else { a.style.right = off + 'px'; a.style.left = 'auto'; }
    }
  }

  /* The row has to read as one set, so the deck is ordered by aspect ratio:
     squares sit by squares, rectangles by rectangles, portraits by portraits.
     Three cards of nearly the same shape are what keeps the visible row even. */
  function orderByRatio(lb) {
    if (!deck) return;
    var kids = [].slice.call(deck.children);
    if (kids.length < 2) return;
    var left = kids.length, done = false;
    function apply() {
      if (done) return;
      done = true;
      kids.sort(function (a, b) { return ratioOf(a) - ratioOf(b); });
      for (var i = 0; i < kids.length; i++) deck.appendChild(kids[i]);
      srcs = [].map.call(deck.children, function (c) { return c.firstChild.getAttribute('src'); });
      if (lb && lb.isConnected) render(lb);
    }
    kids.forEach(function (k) {
      var im = k.firstChild;
      function fin() { if (--left <= 0) apply(); }
      if (im.naturalWidth && im.naturalHeight) fin();
      else { im.addEventListener('load', fin, { once: true }); im.addEventListener('error', fin, { once: true }); }
    });
  }

  /* React owns the image and the counter and updates them on the click, so the
     deck re-reads the live image straight away instead of waiting for the tick:
     the cards and the counter then move together. */
  function syncSoon(lb) {
    setTimeout(function () {
      var l2 = document.querySelector('.pf-lightbox');
      if (l2 && deck && deck.isConnected) render(l2);
    }, 30);
  }

  function size(media) {
    var mw = media.clientWidth, mh = media.clientHeight;
    if (!mw) return;
    if (media.classList.contains('pf-deck-phone')) {
      var dlg = media.closest('.pf-lightbox');
      var scale = dlg && dlg.offsetWidth ? dlg.getBoundingClientRect().width / dlg.offsetWidth : 1;
      var visH = scale ? Math.round(window.innerHeight / scale) : mh;
      var dh = Math.round(visH * 0.56);
      var dw = Math.min(Math.round(mw * 0.86), Math.round(dh * 1.2));
      media.style.height = Math.round(dh * 1.45) + 'px';
      media.style.setProperty('--dh', dh + 'px');
      media.style.setProperty('--dw', dw + 'px');
      return;
    }
    fitBoxes(media);
    placeArrows(media.closest('.pf-lightbox'));
  }

  function step(d) {
    if (!deck || !srcs.length) return;
    idx = (idx + d + srcs.length) % srcs.length;
    paint();
  }

  function paint() {
    if (!deck) return;
    var n = srcs.length, kids = deck.children;
    for (var i = 0; i < kids.length; i++) {
      var dd = i - idx;
      if (dd > n / 2) dd -= n;
      if (dd < -n / 2) dd += n;
      kids[i].className = 'pf-deck-card ' + (dd === 0 ? 'pf-deck-c' : dd === 1 ? 'pf-deck-r' : dd === -1 ? 'pf-deck-l' : dd > 1 ? 'pf-deck-fr' : 'pf-deck-fl');
    }
    if (deck.parentElement && !deck.parentElement.classList.contains('pf-deck-phone')) place(deck.parentElement);
    var cnt = deck.parentElement.querySelector('.pf-deck-count');
    if (cnt) cnt.textContent = (idx + 1) + ' / ' + n;
  }

  function render(lb) {
    if (!deck || !deck.isConnected) return;
    var cur = liveSrc(lb), n = srcs.length;
    var ni = srcs.indexOf(cur);
    if (ni < 0) ni = 0;
    idx = ni;
    var kids = deck.children;
    for (var i = 0; i < kids.length; i++) {
      var d = i - idx;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      kids[i].className = 'pf-deck-card ' + (d === 0 ? 'pf-deck-c' : d === 1 ? 'pf-deck-r' : d === -1 ? 'pf-deck-l' : d > 1 ? 'pf-deck-fr' : 'pf-deck-fl');
    }
    size(deck.parentElement);
  }

  function tick() {
    var lb = document.querySelector('.pf-lightbox');
    if (!lb) { if (deck) { deck = null; idx = -1; } return; }
    if (!deck || !deck.isConnected) {
      if (lb.querySelector('.pf-album-img')) build(lb);
      if (!deck) return;
    }
    if (deck.parentElement && deck.parentElement.classList.contains('pf-deck-phone')) { size(deck.parentElement); return; }
    render(lb);
  }
  setInterval(tick, 120);
  window.addEventListener('resize', function () { var lb = document.querySelector('.pf-lightbox'); if (lb) render(lb); });
})();
