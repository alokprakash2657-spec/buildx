/* ==========================================================================
   Reusable Badge Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.Badge = function(text, tone, showDot) {
    var esc = BX.utils.esc;
    var t = tone || BX.utils.statusTone(text);
    var dot = showDot !== false ? '<span class="bx-badge-dot"></span>' : '';
    return '<span class="bx-badge bx-badge-' + esc(t) + '">' + dot + esc(text) + '</span>';
  };
})(window.BUILDX);
