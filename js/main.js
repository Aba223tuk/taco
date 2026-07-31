/* Cafe On The Hill — nav, menu tabs, scroll reveal, today's hours.
   No dependencies. */
(function () {
  'use strict';

  /* ── Mobile nav ─────────────────────────────────────────── */
  var toggle = document.getElementById('navToggle');
  var mobile = document.getElementById('navMobile');

  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      mobile.classList.toggle('is-open', !open);
    });

    // Close after tapping any link inside the drawer.
    mobile.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        mobile.classList.remove('is-open');
      }
    });
  }

  /* ── Header shadow once scrolled ────────────────────────── */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Menu tabs ──────────────────────────────────────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));

  function selectTab(tab) {
    tabs.forEach(function (t) {
      var isTarget = t === tab;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      t.classList.toggle('is-active', isTarget);
      t.setAttribute('aria-selected', String(isTarget));
      if (panel) {
        panel.classList.toggle('is-active', isTarget);
        panel.hidden = !isTarget;
      }
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });

    // Arrow-key navigation between tabs, per the tablist pattern.
    tab.addEventListener('keydown', function (e) {
      var delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!delta) return;
      e.preventDefault();
      var next = tabs[(i + delta + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  /* ── Highlight today's row in the hours table ───────────── */
  var todayRow = document.querySelector('#hoursTable tr[data-day="' + new Date().getDay() + '"]');
  if (todayRow) todayRow.classList.add('is-today');

  /* ── Footer year ────────────────────────────────────────── */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ── Reveal on scroll ───────────────────────────────────── */
  var reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(function (el, i) {
    // Stagger siblings slightly so groups cascade instead of popping at once.
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    observer.observe(el);
  });
})();
