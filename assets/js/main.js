/* British V — UK visa application support
   Navigation, the eligibility assessment funnel and conversion analytics. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Analytics: pushes to dataLayer when a tag manager is present and
     always fires a DOM event so any other tool can listen.
     ------------------------------------------------------------------ */
  function track(name, detail) {
    var payload = Object.assign({ event: name }, detail || {});
    (window.dataLayer = window.dataLayer || []).push(payload);
    document.dispatchEvent(new CustomEvent('bv:' + name, { detail: payload }));
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-ev]');
    if (el) track(el.getAttribute('data-ev'), { label: el.textContent.trim().slice(0, 60) });
  });

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('navMenu');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     Eligibility assessment
     ------------------------------------------------------------------ */
  var form = document.getElementById('quiz');
  if (!form) return;

  var steps = Array.prototype.slice.call(form.querySelectorAll('.quiz__step'));
  var bar = document.getElementById('quizBar');
  var count = document.getElementById('quizCount');
  var backBtn = document.getElementById('quizBack');
  var nextBtn = document.getElementById('quizNext');
  var submitBtn = document.getElementById('quizSubmit');
  var done = document.getElementById('quizDone');
  var continueBtn = document.getElementById('quizContinue');
  var outcomeField = document.getElementById('outcomeField');
  var current = 0;
  var started = false;

  var MESSAGES = {
    purpose: 'Please choose the main purpose of your trip.',
    nationality: 'Please enter your nationality.',
    age: 'Please select your age range.',
    travel: 'Please give an approximate travel date.',
    previous: 'Please tell us whether you have applied before.',
    outcome: 'Please select the outcome of that application.',
    documents: 'Please choose one option.',
    name: 'Please enter your full name.',
    phone: 'Please enter a phone or WhatsApp number.',
    email: 'Please enter a valid email address.',
    consent: 'Please confirm you agree before continuing.'
  };

  /* show the follow-up question only when a previous application is declared */
  form.addEventListener('change', function (e) {
    if (e.target.name === 'previous') {
      var yes = e.target.value === 'Yes';
      outcomeField.hidden = !yes;
      if (!yes) {
        form.querySelectorAll('[name="outcome"]').forEach(function (r) { r.checked = false; });
        clearError('outcome');
      }
    }
    if (e.target.name) clearError(e.target.name);
  });

  function setError(field, message) {
    var slot = form.querySelector('[data-err="' + field + '"]');
    if (slot) slot.textContent = message;
    form.querySelectorAll('[name="' + field + '"]').forEach(function (el) {
      el.setAttribute('aria-invalid', 'true');
    });
  }

  function clearError(field) {
    var slot = form.querySelector('[data-err="' + field + '"]');
    if (slot) slot.textContent = '';
    form.querySelectorAll('[name="' + field + '"]').forEach(function (el) {
      el.removeAttribute('aria-invalid');
    });
  }

  function value(field) {
    var els = form.querySelectorAll('[name="' + field + '"]');
    if (!els.length) return '';
    if (els[0].type === 'radio') {
      var picked = Array.prototype.find.call(els, function (r) { return r.checked; });
      return picked ? picked.value : '';
    }
    if (els[0].type === 'checkbox') return els[0].checked ? 'Yes' : '';
    return els[0].value.trim();
  }

  var REQUIRED = [
    ['purpose', 'nationality', 'age'],
    ['travel', 'previous'],
    ['documents'],
    ['name', 'phone', 'email', 'consent']
  ];

  function validateStep(index) {
    var fields = REQUIRED[index].slice();
    if (index === 1 && value('previous') === 'Yes') fields.push('outcome');

    var firstBad = null;
    fields.forEach(function (f) {
      var v = value(f);
      var bad = !v;
      if (!bad && f === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (!bad && f === 'phone') bad = v.replace(/[^\d]/g, '').length < 7;
      if (bad) {
        setError(f, MESSAGES[f]);
        if (!firstBad) firstBad = f;
      } else {
        clearError(f);
      }
    });

    if (firstBad) {
      var el = form.querySelector('[name="' + firstBad + '"]');
      if (el) el.focus();
      return false;
    }
    return true;
  }

  function render() {
    steps.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    bar.style.width = ((current + 1) / steps.length * 100) + '%';
    count.textContent = 'Step ' + (current + 1) + ' of ' + steps.length;
    backBtn.hidden = current === 0;
    nextBtn.hidden = current === steps.length - 1;
    submitBtn.hidden = current !== steps.length - 1;
  }

  nextBtn.addEventListener('click', function () {
    if (!started) { started = true; track('eligibility_start'); }
    if (!validateStep(current)) return;
    track('eligibility_step_complete', { step: current + 1 });
    current += 1;
    render();
    form.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });

  backBtn.addEventListener('click', function () {
    current = Math.max(0, current - 1);
    render();
  });

  form.addEventListener('focusin', function () {
    if (!started) { started = true; track('eligibility_start'); }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(current)) return;
    track('eligibility_step_complete', { step: steps.length });

    var answers = {
      Purpose: value('purpose'),
      Nationality: value('nationality'),
      'Age range': value('age'),
      'Planned travel': value('travel'),
      'Applied before': value('previous'),
      Outcome: value('outcome') || '—',
      Documents: value('documents'),
      Name: value('name'),
      Phone: value('phone'),
      Email: value('email')
    };

    track('lead_submit', { purpose: answers.Purpose, documents: answers.Documents });

    /* No server is attached to this page yet: the answers are handed to the
       team through the visitor's own mail client. Replace this with a POST to
       the CRM endpoint once one exists. */
    var body = Object.keys(answers).map(function (k) { return k + ': ' + answers[k]; }).join('\n');
    continueBtn.setAttribute(
      'href',
      'mailto:info@Britishv.com?subject=' + encodeURIComponent('UK visa assessment — ' + answers.Name) +
      '&body=' + encodeURIComponent(body)
    );

    form.hidden = true;
    done.hidden = false;
    done.focus();
    done.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  render();
})();
