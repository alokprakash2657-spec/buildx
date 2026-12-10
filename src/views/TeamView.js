/* ==========================================================================
   BUILDX Team & Subcontractors Directory View
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.TeamView = function() {
    var members = BX.DATA.team;
    return (
      '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:20px;">' +
        '<div class="bx-section-bar">' +
          '<div><h3 class="bx-section-title">Leadership &amp; Field Engineering Roster</h3><p class="bx-card-subtitle">Direct dispatch contacts across active BUILDX sites</p></div>' +
          BX.Badge(members.length + ' Active Leads', 'success') +
        '</div>' +
        '<div class="bx-grid-3">' +
          members.map(function(m) {
            return (
              '<article class="bx-card bx-card-hover bx-card-pad" style="display:flex;flex-direction:column;gap:14px;">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;">' +
                  '<div style="display:flex;align-items:center;gap:12px;">' +
                    '<div class="bx-avatar-chip" style="width:46px;height:46px;font-size:0.95rem;margin:0;background:' + esc(m.color) + '">' + esc(m.initials) + '</div>' +
                    '<div>' +
                      '<div style="font-size:0.95rem;font-weight:600;color:var(--bx-text-primary);">' + esc(m.name) + '</div>' +
                      '<div style="font-size:0.76rem;color:var(--bx-text-muted);">' + esc(m.role) + '</div>' +
                    '</div>' +
                  '</div>' +
                  BX.Badge(m.status) +
                '</div>' +
                '<div style="padding:10px 12px;border-radius:10px;background:var(--bx-bg);font-size:0.78rem;display:flex;justify-content:space-between;">' +
                  '<span style="color:var(--bx-text-muted);">Specialty</span>' +
                  '<strong style="color:var(--bx-text-primary);">' + esc(m.specialty) + '</strong>' +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:6px;font-size:0.78rem;color:var(--bx-text-secondary);">' +
                  '<div style="display:flex;align-items:center;gap:8px;">' + BX.Icon('mail', { size: 14 }) + '<span>' + esc(m.email) + '</span></div>' +
                  '<div style="display:flex;align-items:center;gap:8px;">' + BX.Icon('phone', { size: 14 }) + '<span>' + esc(m.phone) + '</span></div>' +
                '</div>' +
                '<div style="padding-top:10px;border-top:1px solid var(--bx-border-subtle);display:flex;align-items:center;justify-content:space-between;">' +
                  '<span style="font-size:0.74rem;color:var(--bx-text-muted);">Assigned to <strong>' + m.projects + '</strong> sites</span>' +
                  BX.Button({ label: 'Ping Lead', variant: 'secondary', size: 'sm', attrs: 'data-ping-member="' + esc(m.name) + '"' }) +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  };
})(window.BUILDX);
