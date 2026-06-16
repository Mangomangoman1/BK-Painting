/* ============================================================
   BK Custom Painting & Fine Finish — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---- Nav: solid background on scroll ---- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  const toggle = document.querySelector('.nav-toggle');
  const sheet = document.querySelector('.mobile-menu');
  if (toggle && sheet) {
    const setOpen = (open) => {
      toggle.classList.toggle('open', open);
      sheet.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!sheet.classList.contains('open')));
    sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  }

  /* ---- Scroll reveal ---- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---- Services: hover/focus drives specimen preview ---- */
  const rows = document.querySelectorAll('.svc-row');
  const specimens = document.querySelectorAll('.specimen');
  const capName = document.querySelector('.specimen-cap .sc-name');
  const capTag = document.querySelector('.specimen-cap .sc-tag');
  const setActive = (key, name, tag) => {
    rows.forEach((r) => r.classList.toggle('active', r.dataset.key === key));
    specimens.forEach((s) => s.classList.toggle('show', s.dataset.key === key));
    if (capName && name) capName.textContent = name;
    if (capTag && tag) capTag.textContent = tag;
  };
  rows.forEach((row) => {
    const activate = () => setActive(row.dataset.key, row.dataset.name, row.dataset.tag);
    row.addEventListener('mouseenter', activate);
    row.addEventListener('focusin', activate);
    row.addEventListener('click', activate);
  });

  /* ---- Quote form: faux submit ---- */
  const form = document.querySelector('#estimate-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const body = form.querySelector('.ticket-body');
      const foot = form.querySelector('.ticket-foot');
      const success = form.parentElement.querySelector('.form-success');
      if (body) body.style.display = 'none';
      if (foot) foot.style.display = 'none';
      if (success) success.classList.add('show');
    });
  }

  /* ---- Footer year ---- */
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Subtle hero parallax on the painted panel ---- */
  const paint = document.querySelector('.hero-paint');
  if (paint && !reduce) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 600);
      paint.style.transform = `translateY(${y * 0.04}px)`;
    }, { passive: true });
  }
})();
