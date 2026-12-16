/* LifeTool — 포스타입 유료 가이드 안내(CTA) 영역의 GA4 계측
   클릭: guide_cta_click / 화면 노출: guide_cta_view (한 번만) */
(function () {
  'use strict';

  function track(eventName, el) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, {
      cta_id: el.getAttribute('data-postype-cta') || 'unknown',
      cta_page: location.pathname,
      link_url: el.href || ''
    });
  }

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-postype-cta]') : null;
    if (!el) return;
    track('guide_cta_click', el);
  });

  var targets = document.querySelectorAll('[data-postype-cta]');
  if (!targets.length || typeof IntersectionObserver !== 'function') return;

  var seen = false;
  var io = new IntersectionObserver(function (entries) {
    if (seen) return;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        seen = true;
        track('guide_cta_view', targets[0]);
        io.disconnect();
        return;
      }
    }
  }, { threshold: 0.5 });
  io.observe(targets[0].closest('.guide-cta') || targets[0]);
})();
