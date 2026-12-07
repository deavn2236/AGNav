"use strict";
(() => {
  document.querySelectorAll('video[autoplay]').forEach(video => {
    video.muted = true;
    let visible = true;
    const syncPlayback = () => {
      if (visible && !document.hidden) video.play().catch(() => {});
      else video.pause();
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        syncPlayback();
      }, { threshold: 0.08 }).observe(video);
    }
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();
  });
})();
