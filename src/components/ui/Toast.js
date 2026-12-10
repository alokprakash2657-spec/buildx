/* ==========================================================================
   Reusable Toast Notification System
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.toast = {
    show: function(message, iconName) {
      var stack = document.getElementById('toast-root');
      if (!stack) return;
      var el = document.createElement('div');
      el.className = 'bx-toast';
      el.innerHTML =
        '<span style="color:var(--bx-orange);display:inline-flex;">' + BX.Icon(iconName || 'check-circle', { size: 16 }) + '</span>' +
        '<span>' + BX.utils.esc(message) + '</span>';
      stack.appendChild(el);
      setTimeout(function() {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = 'all 200ms ease';
        setTimeout(function() {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 220);
      }, 2800);
    }
  };
})(window.BUILDX);
