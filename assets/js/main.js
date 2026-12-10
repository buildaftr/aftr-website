/* AFTR site behaviour: hero intro, cycling phrases, agency tooltips. No tracking. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero ---------- */
  var hero = document.querySelector('.hero');
  var phrasesEl = document.getElementById('phrases');
  var chipsEl = document.getElementById('chips');

  if (hero && phrasesEl && chipsEl) {
    var items = [
      {
        chip: 'the phone bans',
        problem: 'Phones are increasingly out of the classroom. The apps are still designed to keep kids hooked the moment the bell rings.',
        fix: 'Risk assessments, safety-by-design mandates and researcher access to see how feeds really work.',
        tags: ['Transparency', 'Privacy']
      },
      {
        chip: 'the data center fight',
        problem: 'Communities are fighting data centers one zoning board at a time, often without knowing who is behind them.',
        fix: 'Transparency disclosures throughout the stack, a check on the monopoly rents and ownership structures driving the build out.',
        tags: ['Transparency', 'Antitrust']
      },
      {
        chip: 'the lawsuits',
        problem: 'A judge ruled Google illegally kept its search monopoly. The remedy left the company intact.',
        fix: 'An expert regulator with authority to set rules up front, not just sue after the damage is done.',
        tags: ['Antitrust']
      }
    ];

    var fixCard = document.getElementById('fix-card');
    var fixTitle = document.getElementById('fix-title');
    var fixProblem = document.getElementById('fix-problem');
    var fixText = document.getElementById('fix-text');
    var fixTags = document.getElementById('fix-tags');
    var pauseBtn = document.getElementById('pause-btn');

    var current = 0;
    var paused = reduceMotion;
    var timer = null;

    // Build phrase layers and chips
    phrasesEl.innerHTML = '';
    var phraseEls = items.map(function (item, i) {
      var span = document.createElement('span');
      span.className = 'phrase' + (i === 0 ? ' is-active' : '');
      span.textContent = item.chip + '?';
      if (i !== 0) span.setAttribute('aria-hidden', 'true');
      phrasesEl.appendChild(span);
      return span;
    });

    var chipEls = items.map(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = item.chip;
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        setPaused(true);
        fixCard.setAttribute('aria-live', 'polite');
        show(i);
      });
      chipsEl.appendChild(b);
      return b;
    });

    function show(i) {
      current = i;
      phraseEls.forEach(function (el, k) {
        var on = k === i;
        el.classList.toggle('is-active', on);
        if (on) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
      });
      chipEls.forEach(function (el, k) { el.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      var item = items[i];
      fixTitle.textContent = 'What comes AFTR ' + item.chip + '?';
      fixProblem.textContent = item.problem;
      fixText.textContent = item.fix;
      fixTags.innerHTML = '';
      item.tags.forEach(function (t) {
        var s = document.createElement('span');
        s.className = 'tag';
        s.textContent = t;
        fixTags.appendChild(s);
      });
    }

    function setPaused(p) {
      paused = p;
      hero.classList.toggle('is-paused', p);
      pauseBtn.textContent = p ? 'Play' : 'Pause';
      pauseBtn.setAttribute('aria-label', p ? 'Play the moving header' : 'Pause the moving header');
    }

    function startCycling() {
      clearInterval(timer);
      timer = setInterval(function () {
        if (!paused && !hero.classList.contains('is-intro')) show((current + 1) % items.length);
      }, 6000);
    }

    pauseBtn.hidden = false;
    setPaused(paused);
    var introTimer = null;
    function playIntro() {
      clearTimeout(introTimer);
      show(0);
      setPaused(false);
      if (reduceMotion) return;
      hero.classList.add('is-intro');
      introTimer = setTimeout(function () { hero.classList.remove('is-intro'); }, 3500);
    }
    pauseBtn.addEventListener('click', function () {
      if (paused) { playIntro(); } else { setPaused(true); }
    });

    // Intro: "What comes AFTR this?" alone, then the interactive header.
    if (reduceMotion) {
      hero.classList.remove('is-intro');
      startCycling();
    } else {
      setTimeout(function () {
        hero.classList.remove('is-intro');
        startCycling();
      }, 3500);
    }
  } else if (hero) {
    hero.classList.remove('is-intro');
  }

  /* ---------- Get involved header photos: pause button ---------- */
  var photoBtn = document.getElementById('photo-pause');
  var giHero = document.querySelector('.gi-hero');
  if (photoBtn && giHero) {
    photoBtn.hidden = reduceMotion;
    photoBtn.addEventListener('click', function () {
      var p = !giHero.classList.contains('is-paused');
      giHero.classList.toggle('is-paused', p);
      photoBtn.textContent = p ? 'Play photos' : 'Pause photos';
    });
  }

  /* ---------- Agency tooltips (tap / click support) ---------- */
  var agencies = Array.prototype.slice.call(document.querySelectorAll('.agency'));
  function closeAll(except) {
    agencies.forEach(function (a) {
      if (a !== except) {
        a.classList.remove('is-open');
        a.querySelector('.agency-btn').setAttribute('aria-expanded', 'false');
      }
    });
  }
  agencies.forEach(function (a) {
    var btn = a.querySelector('.agency-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !a.classList.contains('is-open');
      closeAll(a);
      a.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
