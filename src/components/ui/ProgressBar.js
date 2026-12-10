/* ==========================================================================
   Reusable ProgressBar Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.ProgressBar = function(pct, opts) {
    opts = opts || {};
    var esc = BX.utils.esc;
    var safePct = Math.max(0, Math.min(100, Number(pct) || 0));
    var toneCls = opts.tone ? ' is-' + opts.tone : (safePct >= 80 ? ' is-success' : safePct < 40 ? ' is-orange' : '');
    var header = opts.hideHeader ? '' :
      '<div class="bx-progress-header">' +
        '<span class="bx-progress-label">' + esc(opts.label || 'Completion') + '</span>' +
        '<span class="bx-progress-pct">' + safePct + '%</span>' +
      '</div>';
    return (
      '<div class="bx-progress-wrap">' +
        header +
        '<div class="bx-progress-track">' +
          '<div class="bx-progress-fill' + toneCls + '" style="width:' + safePct + '%"></div>' +
        '</div>' +
      '</div>'
    );
  };
})(window.BUILDX);
