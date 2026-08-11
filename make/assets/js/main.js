/* Julia Tralewska Make-up Artist
   Bez zależności zewnętrznych. Cały ruch respektuje ustawienie
   "ogranicz animacje" w systemie. Nigdzie nie nasłuchujemy zdarzenia
   scroll, korzystamy wyłącznie z IntersectionObserver. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Rok w stopce ---------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------------- Menu mobilne ---------------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('nav-links');

  if (burger && links) {
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
      links.classList.toggle('is-open', open);
    };

    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });

    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        burger.focus();
      }
    });

    // Po powrocie do widoku desktopowego menu nie może zostać w stanie otwartym.
    // Próg musi odpowiadać regule 1080 px w arkuszu stylów.
    window.matchMedia('(min-width: 1081px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------------- Wejścia przy przewijaniu ---------------- */
  var revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

})();
