/* LifeTool — shared helpers (no external requests) */
(function () {
  'use strict';

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Toast
  var toastEl = null;
  var toastTimer = null;
  window.showToast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    // force reflow so the transition runs again
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  };

  // Clipboard with fallback for older/embedded browsers
  window.copyText = function (text) {
    var done = function (ok) {
      if (ok) { window.showToast('복사했어요'); }
      else { window.showToast('복사에 실패했어요. 길게 눌러 직접 복사해 주세요.'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else {
      done(fallback(text));
    }
    function fallback(t) {
      try {
        var ta = document.createElement('textarea');
        ta.value = t;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    }
  };

  // Thousands separator helpers
  window.fmtWon = function (n) {
    return Math.round(n).toLocaleString('ko-KR');
  };
  window.digitsOnly = function (str) {
    return String(str).replace(/[^\d]/g, '');
  };
})();
