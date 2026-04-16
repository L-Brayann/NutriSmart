(() => {
  const INTRO_DURATION_MS = 2000;
  const INTRO_FADE_MS = 500;

  function initRevealOnScroll() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  function initCurrentYear() {
    const yearTarget = document.getElementById('current-year');
    if (!yearTarget) return;
    yearTarget.textContent = String(new Date().getFullYear());
  }

  function initAnchorScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function initIntro() {
    const introScreen = document.getElementById('site-intro');
    if (!introScreen) return;

    document.body.classList.add('intro-active');
    window.setTimeout(() => {
      introScreen.classList.add('is-hidden');
      document.body.classList.remove('intro-active');
      window.setTimeout(() => introScreen.remove(), INTRO_FADE_MS);
    }, INTRO_DURATION_MS);
  }

  initRevealOnScroll();
  initCurrentYear();
  initAnchorScroll();
  initIntro();
})();
