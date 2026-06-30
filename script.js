/* ===== Haskins Recycling — interactions ===== */
(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const fab = document.getElementById('fab');
  const progress = document.getElementById('scrollProgress');

  /* --- Scroll: navbar style, progress bar, FAB --- */
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 30);
    fab.classList.toggle('show', y > 600);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Mobile menu --- */
  function closeMenu() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  navToggle.addEventListener('click', function () {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* --- Reveal on scroll --- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // gentle stagger for items revealed together
          const delay = entry.target.dataset.delay || (i % 4) * 80;
          setTimeout(function () { entry.target.classList.add('in'); }, delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* --- Quote form (front-end only, no backend) --- */
  const form = document.getElementById('quoteForm');
  const note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let ok = true;
      ['name', 'phone'].forEach(function (id) {
        const field = document.getElementById(id);
        if (!field.value.trim()) { field.classList.add('invalid'); ok = false; }
        else { field.classList.remove('invalid'); }
      });
      if (!ok) {
        note.textContent = 'Please add your name and a phone number so we can reach you.';
        note.classList.remove('success');
        return;
      }

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      // Build a pre-filled email to Haskins so the request actually goes somewhere.
      const subject = 'Free quote request — ' + service;
      const body =
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Email: ' + (email || '—') + '\n' +
        'Service: ' + service + '\n' +
        'Details: ' + (message || '—');
      const mailto = 'mailto:haskinsrecycling@yahoo.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      note.textContent = 'Thanks ' + name + '! Opening your email app to send the request…';
      note.classList.add('success');

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✓ Request ready';
      setTimeout(function () { window.location.href = mailto; }, 700);
      setTimeout(function () {
        btn.textContent = 'Send my request';
        form.reset();
      }, 2600);
    });

    form.querySelectorAll('input').forEach(function (i) {
      i.addEventListener('input', function () { i.classList.remove('invalid'); });
    });
  }

  /* --- Footer year --- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
