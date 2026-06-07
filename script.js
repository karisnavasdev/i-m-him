(function () {
  'use strict';

  // Nav scroll effect
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile menu toggle
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
    });
  });

  // Copy CA
  function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(function () {
      btn.classList.add('copied');
      setTimeout(function () { btn.classList.remove('copied'); }, 2000);
    });
  }

  document.getElementById('copyCa').addEventListener('click', function () {
    copyText('xyzpump', this);
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText(btn.dataset.copy, btn);
    });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll(
    '.section-header, .about-grid, .gallery, .step, .chart-wrapper, .joinus-banner, .joinus-content'
  );
  revealEls.forEach(function (el) { el.classList.add('reveal'); });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { observer.observe(el); });

  // Stagger steps
  document.querySelectorAll('.step').forEach(function (step, i) {
    step.style.transitionDelay = (i * 0.1) + 's';
  });
})();
