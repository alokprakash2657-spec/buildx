/* ==========================================================================
   BUILDX Projects Portfolio View (Grid & Linear-style Table Toggle)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.ProjectsView = function(state) {
    var filters = ['All', 'On Track', 'Ahead', 'At Risk', 'Planning'];
    var q = (state.projectSearch || '').toLowerCase().trim();

    var filtered = state.projects.filter(function(p) {
      var matchStatus = state.projectFilter === 'All' || p.status === state.projectFilter;
      var matchQuery = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.location.toLowerCase().indexOf(q) !== -1 || p.client.toLowerCase().indexOf(q) !== -1;
      return matchStatus && matchQuery;
    });

    var toolbar =
      '<div class="bx-section-bar">' +
        '<div class="bx-tabs">' +
          filters.map(function(f) {
            return '<button type="button" class="bx-tab' + (state.projectFilter === f ? ' is-active' : '') + '" data-proj-filter="' + esc(f) + '">' + esc(f) + '</button>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
          '<input id="bx-project-search" class="bx-input" style="width:220px;height:38px;" type="search" placeholder="Filter by site or city..." value="' + esc(state.projectSearch) + '" />' +
          '<div class="bx-tabs">' +
            '<button type="button" class="bx-tab' + (state.projectLayout === 'grid' ? ' is-active' : '') + '" data-proj-layout="grid" title="Grid View">' + BX.Icon('grid', { size: 15 }) + '</button>' +
            '<button type="button" class="bx-tab' + (state.projectLayout === 'table' ? ' is-active' : '') + '" data-proj-layout="table" title="Table View">' + BX.Icon('list', { size: 15 }) + '</button>' +
          '</div>' +
          BX.Button({ label: 'New Project', variant: 'accent', icon: 'plus', attrs: 'data-action="new-project"' }) +
        '</div>' +
      '</div>';

    var body = '';
    if (!filtered.length) {
      body = '<div class="bx-card bx-card-pad" style="text-align:center;padding:48px 20px;color:var(--bx-text-muted);">No construction projects match your current filter.</div>';
    } else if (state.projectLayout === 'grid') {
      body = '<div class="bx-grid-3">' + filtered.map(BX.ProjectCard).join('') + '</div>';
    } else {
      body =
        '<div class="bx-card"><div class="bx-table-wrap"><table class="bx-table">' +
          '<thead><tr><th>Project</th><th>Category</th><th>Status</th><th>Progress</th><th>Spent / Budget</th><th>Handover</th><th>Team</th></tr></thead>' +
          '<tbody>' +
            filtered.map(function(p) {
              return (
                '<tr style="cursor:pointer;" data-open-project="' + esc(p.id) + '">' +
                  '<td><strong style="color:var(--bx-text-primary);display:block;">' + esc(p.name) + '</strong><span style="font-size:0.74rem;color:var(--bx-text-muted);">' + esc(p.location) + '</span></td>' +
                  '<td>' + esc(p.category) + '</td>' +
                  '<td>' + BX.Badge(p.status) + '</td>' +
                  '<td style="min-width:140px;">' + BX.ProgressBar(p.progress, { hideHeader: true }) + '<span style="font-size:0.72rem;color:var(--bx-text-muted);">' + p.progress + '%</span></td>' +
                  '<td><strong>' + esc(BX.utils.formatCurrency(p.spent)) + '</strong> / ' + esc(BX.utils.formatCurrency(p.budget)) + '</td>' +
                  '<td>' + esc(p.dueDate) + '</td>' +
                  '<td>' + BX.AvatarGroup(p.teamIds) + '</td>' +
                '</tr>'
              );
            }).join('') +
          '</tbody>' +
        '</table></div></div>';
    }

    return '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:20px;">' + toolbar + body + '</div>';
  };
})(window.BUILDX);
