// Gentle entrance effects. The site works fully without this file.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll('.hero > *, .feature-text > *, .feature > img, .snapshots > h2, .snap, .study > *');
  const seen = new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.style.transitionDelay = `${order++ * 90}ms`;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }
  });
  items.forEach((el) => { el.classList.add('reveal'); seen.observe(el); });
  // Remove the effect afterwards so hover transitions behave normally.
  document.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'opacity' && e.target.classList.contains('in')) {
      e.target.classList.remove('reveal', 'in');
      e.target.style.transitionDelay = '';
    }
  });
})();
