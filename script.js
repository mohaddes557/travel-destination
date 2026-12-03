// Travel Destination — interactions and motion
const nav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
menuToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Reveal elements as they enter the viewport.
const revealTargets = document.querySelectorAll('.section-kicker, .intro-grid, .stats-row, .section-heading, .destination-card, .grid-foot, .experience-content, .journal-card, .contact h2');
revealTargets.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
revealTargets.forEach(el => revealObserver.observe(el));

// Gentle 3D tilt on destination cards (disabled on touch screens).
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (canHover) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(1000px) rotateY(${(x - .5) * 7}deg) rotateX(${(.5 - y) * 7}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

// Soft cursor light follows the pointer.
const glow = document.querySelector('.cursor-glow');
if (canHover && glow) {
  window.addEventListener('pointermove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
} else if (glow) glow.style.display = 'none';

// Count-up figures when the stats row appears.
const stats = document.querySelector('.stats-row');
let counted = false;
if (stats) {
  const countObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      stats.querySelectorAll('[data-count]').forEach(el => {
        const target = Number(el.dataset.count);
        const start = performance.now();
        const duration = 1300;
        const tick = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.round(target * eased) + (target === 120 ? '+' : '+');
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      countObserver.disconnect();
    }
  }, { threshold: .35 });
  countObserver.observe(stats);
}

// Pause the hero video when the tab is hidden to save resources.
const heroVideo = document.querySelector('.hero-video video');
document.addEventListener('visibilitychange', () => {
  if (!heroVideo) return;
  if (document.hidden) heroVideo.pause();
  else heroVideo.play().catch(() => {});
});
