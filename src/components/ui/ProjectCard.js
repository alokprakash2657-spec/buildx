/* ==========================================================================
   Reusable Construction ProjectCard Component
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  BX.ProjectCard = function(project) {
    var esc = BX.utils.esc;
    var pctBudget = Math.round((project.spent / project.budget) * 100);
    var progressTone = project.status === 'At Risk' ? 'warning' : project.status === 'Ahead' ? 'success' : 'orange';

    return (
      '<article class="bx-card bx-card-hover bx-project-card" data-open-project="' + esc(project.id) + '" tabindex="0" role="button" aria-label="Open ' + esc(project.name) + ' details">' +
        '<div class="bx-project-media">' +
          '<img src="' + esc(project.image) + '" alt="' + esc(project.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + esc(project.fallback) + '\';" />' +
          '<div class="bx-project-media-top">' +
            '<span class="bx-glass-pill">' + BX.Icon('building-2', { size: 12 }) + esc(project.category) + '</span>' +
            BX.Badge(project.status) +
          '</div>' +
        '</div>' +
        '<div class="bx-project-body">' +
          '<div>' +
            '<div class="bx-project-title">' + esc(project.name) + '</div>' +
            '<div class="bx-project-location">' + BX.Icon('map-pin', { size: 13 }) + '<span>' + esc(project.location) + '</span></div>' +
          '</div>' +
          BX.ProgressBar(project.progress, { label: project.phase, tone: progressTone }) +
          '<div class="bx-project-stats">' +
            '<div>' +
              '<div class="bx-project-stat-label">Budget Spent</div>' +
              '<div class="bx-project-stat-val">' + esc(BX.utils.formatCurrency(project.spent)) + ' <span style="font-weight:400;color:var(--bx-text-muted)">/ ' + esc(BX.utils.formatCurrency(project.budget)) + '</span></div>' +
            '</div>' +
            '<div>' +
              '<div class="bx-project-stat-label">Handover</div>' +
              '<div class="bx-project-stat-val">' + esc(project.dueDate) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="bx-project-footer">' +
            BX.AvatarGroup(project.teamIds) +
            '<span style="font-size:0.74rem;font-weight:600;color:var(--bx-orange);display:inline-flex;align-items:center;gap:4px;">' +
              'Inspect <span>' + BX.Icon('arrow-up-right', { size: 14 }) + '</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  };
})(window.BUILDX);
