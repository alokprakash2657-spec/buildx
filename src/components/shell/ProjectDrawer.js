/* ==========================================================================
   BUILDX Project Detail Slide-Over Drawer
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.ProjectDrawer = function(state) {
    if (!state.selectedProjectId) return '';
    var p = BX.utils.getProject(state.selectedProjectId);
    if (!p) return '';

    var relatedTasks = state.tasks.filter(function(t) { return t.projectId === p.id; });
    var pctBudget = Math.round((p.spent / p.budget) * 100);

    return (
      '<div class="bx-drawer-overlay" data-action="close-drawer">' +
        '<aside class="bx-drawer" aria-label="Project Inspector">' +
          '<div class="bx-modal-head">' +
            '<div>' +
              '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">' +
                '<span style="font-size:0.72rem;font-weight:600;color:var(--bx-orange);">' + esc(p.id) + '</span>' +
                BX.Badge(p.status) +
              '</div>' +
              '<h2 class="bx-card-title">' + esc(p.name) + '</h2>' +
            '</div>' +
            '<button type="button" class="bx-icon-btn" data-action="close-drawer" aria-label="Close drawer">' + BX.Icon('x', { size: 18 }) + '</button>' +
          '</div>' +
          '<div class="bx-modal-body">' +
            '<div style="border-radius:14px;overflow:hidden;height:180px;position:relative;">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" style="width:100%;height:100%;object-fit:cover;" onerror="this.onerror=null;this.src=\'' + esc(p.fallback) + '\';" />' +
              '<div class="bx-glass-pill" style="position:absolute;bottom:12px;left:12px;">' + BX.Icon('map-pin', { size: 12 }) + esc(p.location) + '</div>' +
            '</div>' +
            '<div class="bx-grid-2">' +
              '<div class="bx-card" style="padding:12px 14px;background:var(--bx-bg);">' +
                '<div class="bx-project-stat-label">Client Owner</div>' +
                '<div class="bx-project-stat-val">' + esc(p.client) + '</div>' +
              '</div>' +
              '<div class="bx-card" style="padding:12px 14px;background:var(--bx-bg);">' +
                '<div class="bx-project-stat-label">Safety &amp; RFIs</div>' +
                '<div class="bx-project-stat-val">' + esc(p.safetyScore) + ' • ' + p.openRfis + ' Open RFIs</div>' +
              '</div>' +
            '</div>' +
            '<div class="bx-card bx-card-pad" style="background:var(--bx-bg);">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
                '<strong style="font-size:0.84rem;">Financial Utilization (' + pctBudget + '%)</strong>' +
                '<span style="font-size:0.8rem;color:var(--bx-text-muted);">' + esc(BX.utils.formatFullCurrency(p.spent)) + ' / ' + esc(BX.utils.formatFullCurrency(p.budget)) + '</span>' +
              '</div>' +
              BX.ProgressBar(pctBudget, { hideHeader: true, tone: 'orange' }) +
            '</div>' +
            '<div>' +
              '<h4 style="font-size:0.85rem;font-weight:600;margin-bottom:10px;">Construction Phase Milestones</h4>' +
              '<div style="display:flex;flex-direction:column;gap:12px;">' +
                p.milestones.map(function(m) {
                  return BX.ProgressBar(m.pct, { label: m.name, tone: m.pct === 100 ? 'success' : 'orange' });
                }).join('') +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h4 style="font-size:0.85rem;font-weight:600;margin-bottom:10px;">Assigned Project Team</h4>' +
              '<div style="display:flex;flex-direction:column;gap:8px;">' +
                p.teamIds.map(function(id) {
                  var m = BX.utils.getMember(id);
                  return (
                    '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:10px;background:var(--bx-bg);border:1px solid var(--bx-border-subtle);">' +
                      '<div style="display:flex;align-items:center;gap:10px;">' +
                        '<span class="bx-avatar-chip" style="background:' + esc(m.color) + ';margin:0">' + esc(m.initials) + '</span>' +
                        '<div><div style="font-size:0.8rem;font-weight:600;">' + esc(m.name) + '</div><div style="font-size:0.7rem;color:var(--bx-text-muted);">' + esc(m.role) + '</div></div>' +
                      '</div>' +
                      BX.Badge(m.status) +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h4 style="font-size:0.85rem;font-weight:600;margin-bottom:8px;">Active Site Tasks (' + relatedTasks.length + ')</h4>' +
              (relatedTasks.length
                ? relatedTasks.map(function(t) {
                    return (
                      '<div style="padding:10px 12px;border-radius:10px;border:1px solid var(--bx-border);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
                        '<div><div style="font-size:0.8rem;font-weight:500;">' + esc(t.title) + '</div><div style="font-size:0.7rem;color:var(--bx-text-muted);">Due ' + esc(t.due) + '</div></div>' +
                        BX.Badge(t.status) +
                      '</div>'
                    );
                  }).join('')
                : '<p style="font-size:0.8rem;color:var(--bx-text-muted);">No open tasks logged for this site yet.</p>') +
            '</div>' +
          '</div>' +
          '<div class="bx-modal-foot">' +
            BX.Button({ label: 'Open Field Tasks', variant: 'secondary', attrs: 'data-nav="tasks" data-action="close-drawer"' }) +
            BX.Button({ label: 'Done', variant: 'primary', attrs: 'data-action="close-drawer"' }) +
          '</div>' +
        '</aside>' +
      '</div>'
    );
  };
})(window.BUILDX);
