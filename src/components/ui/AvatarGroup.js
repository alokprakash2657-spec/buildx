/* ==========================================================================
   Reusable AvatarGroup Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.AvatarGroup = function(memberIds) {
    var esc = BX.utils.esc;
    var html = '<div class="bx-avatars">';
    (memberIds || []).slice(0, 4).forEach(function(id) {
      var m = BX.utils.getMember(id);
      html += '<span class="bx-avatar-chip" style="background:' + esc(m.color) + '" title="' + esc(m.name + ' — ' + m.role) + '">' + esc(m.initials) + '</span>';
    });
    if ((memberIds || []).length > 4) {
      html += '<span class="bx-avatar-chip" style="background:#64748B">+' + (memberIds.length - 4) + '</span>';
    }
    html += '</div>';
    return html;
  };
})(window.BUILDX);
