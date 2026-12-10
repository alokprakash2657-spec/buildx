/* ==========================================================================
   Reusable KPI StatCard Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.StatCard = function(opts) {
    var esc = BX.utils.esc;
    var iconTone = opts.iconTone ? ' is-' + opts.iconTone : '';
    return (
      '<article class="bx-card bx-card-hover bx-stat-card">' +
        '<div class="bx-stat-top">' +
          '<div class="bx-stat-icon' + iconTone + '">' + BX.Icon(opts.icon, { size: 20 }) + '</div>' +
          BX.Badge(opts.trend, opts.trendTone || 'success', false) +
        '</div>' +
        '<div>' +
          '<div class="bx-stat-label">' + esc(opts.label) + '</div>' +
          '<div class="bx-stat-value-row">' +
            '<div class="bx-stat-value">' + esc(opts.value) + '</div>' +
          '</div>' +
          '<div class="bx-stat-sub">' + esc(opts.subtext) + '</div>' +
        '</div>' +
      '</article>'
    );
  };
})(window.BUILDX);
