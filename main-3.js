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
    3: ['When do you need it?', 'A start and a deadline help me plan the work.'],
    4: ['How do I reach you?', 'So the proposal reaches the right inbox.'],
    done: ['Your brief is ready.', "WhatsApp opened in a new tab. Press send there and I'll take it from there."]
  };

  var ERR = {
    pick: 'Pick at least one thing you need.',
    details: 'Tell me a little about your project (a sentence or two is enough).',
    dates: 'Pick a start date and a deadline.',
    order: 'The deadline cannot come before the start.',
    name: 'Your name helps me say hi properly.',
    email: 'That email does not look right. Mind checking it?',
    phone: 'A phone number helps me reach you quickly.'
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
    3: '<div class="pf-c2-row">' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-start">Start</label>' +
           '<input id="pf-c3-start" class="pf-c2-field" type="date">' +
         '</div>' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-deadline">Deadline</label>' +
           '<input id="pf-c3-deadline" class="pf-c2-field" type="date">' +
         '</div>' +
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
       '<div class="pf-c2-row">' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-phone">Phone</label>' +
           '<input id="pf-c3-phone" class="pf-c2-field" type="tel" autocomplete="tel" placeholder="With country code">' +
         '</div>' +
         '<div class="pf-c2-col">' +
           '<label class="pf-c2-flabel" for="pf-c3-company">Company <span>optional</span></label>' +
           '<input id="pf-c3-company" class="pf-c2-field" type="text" autocomplete="organization" placeholder="Company name">' +
         '</div>' +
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
    var labels = document.querySelectorAll('.pf-c2-tile.is-on .pf-c2-tile-label');
    for (var i = 0; i < labels.length; i++) out.push(labels[i].textContent.trim());
    return out;
  }

  function fmtDate(v) {
    if (!v) return '';
    var p = String(v).split('-');
    if (p.length !== 3) return v;
    var d = parseInt(p[2], 10), m = parseInt(p[1], 10) - 1, y = p[0];
    if (isNaN(d) || isNaN(m) || m < 0 || m > 11) return v;
    return d + ' ' + MONTHS[m] + ' ' + y;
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
      var s = value('pf-c3-start'), d = value('pf-c3-deadline');
      if (!s || !d) {
        var ids = [];
        if (!s) ids.push('pf-c3-start');
        if (!d) ids.push('pf-c3-deadline');
        return { msg: ERR.dates, ids: ids };
      }
      if (d < s) return { msg: ERR.order, ids: ['pf-c3-deadline'] };
    }
    if (n === 4) {
      if (value('pf-c3-name').trim().length < 2) return { msg: ERR.name, ids: ['pf-c3-name'] };
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value('pf-c3-email').trim())) return { msg: ERR.email, ids: ['pf-c3-email'] };
      var phone = value('pf-c3-phone');
      if (/[a-z]/i.test(phone) || phone.replace(/[^0-9]/g, '').length < 7) return { msg: ERR.phone, ids: ['pf-c3-phone'] };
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
      'Timeline: starting ' + fmtDate(value('pf-c3-start')) + ', deadline ' + fmtDate(value('pf-c3-deadline')),
      '',
      'Name: ' + value('pf-c3-name').trim(),
      'Email: ' + value('pf-c3-email').trim(),
      'Phone: ' + value('pf-c3-phone').trim()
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
      ['Timeline', fmtDate(value('pf-c3-start')) + ' to ' + fmtDate(value('pf-c3-deadline'))],
      ['From', value('pf-c3-name').trim() + ' \u00b7 ' + value('pf-c3-email').trim() + ' \u00b7 ' + value('pf-c3-phone').trim() +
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

  /* ---- build ---- */

  function init(right) {
    wired = right;
    right.setAttribute('data-c3step', '1');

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

    var tiles = right.querySelectorAll('.pf-c2-tile');
    for (var j = 0; j < tiles.length; j++) {
      tiles[j].addEventListener('click', function () {
        var e = right.querySelector('.pf-c2-error.is-on');
        if (e) { e.classList.remove('is-on'); e.textContent = ''; }
      });
    }

    setStep(right, 1);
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
