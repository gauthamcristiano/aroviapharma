/* AROVIA PHARMA | Shared motion layer */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Consistent scroll-state behavior across all four pages.
  const headers = document.querySelectorAll('.navbar,.nav');
  const updateHeader = () => headers.forEach(header => {
    header.classList.toggle('scrolled', window.scrollY > 28);
  });
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Subtle reveal for content blocks. Elements remain visible if JS is unavailable.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const candidates = document.querySelectorAll(
      'main section, .section, .contact-card, .product-card, .value-card, .feature-card'
    );
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('arovia-in-view');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    candidates.forEach(element => {
      element.classList.add('arovia-motion-ready');
      observer.observe(element);
    });
  }

  // Shared scroll progress, supporting the different markup names already in use.
  const progress = document.querySelector('.progress span,.scroll-progress span');
  if (progress) {
    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const amount = range > 0 ? (window.scrollY / range) * 100 : 0;
      progress.style.width = amount + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }
})();
