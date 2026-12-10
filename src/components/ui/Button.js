/* ==========================================================================
   Reusable Button Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.Button = function(opts) {
    opts = opts || {};
    var esc = BX.utils.esc;
    var variant = opts.variant || 'secondary';
    var size = opts.size === 'sm' ? ' bx-btn-sm' : '';
    var cls = 'bx-btn bx-btn-' + variant + size + (opts.className ? ' ' + opts.className : '');
    var icon = opts.icon ? BX.Icon(opts.icon, { size: opts.size === 'sm' ? 14 : 16 }) : '';
    var attrs = opts.attrs || '';
    return '<button type="' + (opts.type || 'button') + '" class="' + cls + '" ' + attrs + '>' + icon + '<span>' + esc(opts.label) + '</span></button>';
  };
})(window.BUILDX);
