document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('home-video');
  const video = dialog?.querySelector('video');
  const source = video?.querySelector('source');
  const playButton = dialog?.querySelector('[data-video-play]');
  const soundButton = dialog?.querySelector('[data-video-sound]');
  const updateVideoButtons = () => {
    if (!video) return;
    if (playButton) {
      playButton.textContent = video.paused ? '▶' : '❚❚';
      playButton.setAttribute('aria-label', video.paused ? 'Воспроизвести' : 'Пауза');
      playButton.setAttribute('aria-pressed', String(!video.paused));
    }
    if (soundButton) {
      soundButton.textContent = video.muted ? 'Звук выкл.' : 'Звук вкл.';
      soundButton.setAttribute('aria-label', video.muted ? 'Включить звук' : 'Выключить звук');
      soundButton.setAttribute('aria-pressed', String(!video.muted));
    }
  };
  document.querySelector('[data-open-video]')?.addEventListener('click', () => {
    if (!dialog || !video || !source) return;
    video.controls = window.innerWidth > 600;
    video.muted = true;
    if (!source.src) {
      source.src = source.dataset.src;
      video.load();
    }
    dialog.showModal();
    updateVideoButtons();
    video.play().catch(() => updateVideoButtons());
  });
  playButton?.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => updateVideoButtons());
    else video.pause();
  });
  soundButton?.addEventListener('click', () => { video.muted = !video.muted; });
  ['play', 'pause', 'volumechange'].forEach(type => video?.addEventListener(type, updateVideoButtons));
  document.querySelector('[data-close-video]')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { if (video) { video.pause(); video.currentTime = 0; video.muted = true; } });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const items = document.querySelectorAll('.reveal-on-scroll');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 80px 0px' });
    items.forEach(item => observer.observe(item));
  }

  const scene = document.querySelector('.hero-scene');
  if (scene && !reducedMotion.matches && window.innerWidth > 600) {
    let queued = false;
    const update = () => {
      scene.style.transform = `scale(1.035) translate3d(0, ${Math.min(window.scrollY, 700) * 0.12}px, 0)`;
      queued = false;
    };
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
  }
});
