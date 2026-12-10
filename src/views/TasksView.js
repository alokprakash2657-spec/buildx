/* ==========================================================================
   BUILDX Field Tasks & RFIs Kanban Board View (Linear-style)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };
  var COLUMNS = ['Backlog', 'In Progress', 'Site Inspection', 'Completed'];

  BX.TasksView = function(state) {
    var filteredTasks = state.tasks.filter(function(t) {
      return state.taskProjectFilter === 'All' || t.projectId === state.taskProjectFilter;
    });

    var projOptions = '<option value="All">All Construction Sites</option>' +
      state.projects.map(function(p) {
        var sel = state.taskProjectFilter === p.id ? ' selected' : '';
        return '<option value="' + esc(p.id) + '"' + sel + '>' + esc(p.name) + '</option>';
      }).join('');

    var toolbar =
      '<div class="bx-section-bar">' +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
          '<select id="bx-task-project-filter" class="bx-select" style="width:260px;height:38px;">' + projOptions + '</select>' +
          '<span style="font-size:0.78rem;color:var(--bx-text-muted);">Drag cards between columns or use quick-move arrows</span>' +
        '</div>' +
        BX.Button({ label: 'Add Field Task', variant: 'accent', icon: 'plus', attrs: 'data-action="new-task"' }) +
      '</div>';

    var board =
      '<div class="bx-kanban">' +
        COLUMNS.map(function(col, colIdx) {
          var colTasks = filteredTasks.filter(function(t) { return t.status === col; });
          return (
            '<div class="bx-kanban-col" data-drop-col="' + esc(col) + '">' +
              '<div class="bx-kanban-col-head">' +
                '<div class="bx-kanban-col-title">' + BX.Badge(col, BX.utils.statusTone(col)) + '</div>' +
                '<span style="font-size:0.76rem;font-weight:600;color:var(--bx-text-muted);">' + colTasks.length + '</span>' +
              '</div>' +
              colTasks.map(function(t) {
                var proj = BX.utils.getProject(t.projectId);
                var member = BX.utils.getMember(t.assigneeId);
                var prevCol = colIdx > 0 ? COLUMNS[colIdx - 1] : null;
                var nextCol = colIdx < COLUMNS.length - 1 ? COLUMNS[colIdx + 1] : null;
                return (
                  '<div class="bx-task-card" draggable="true" data-drag-task="' + esc(t.id) + '">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                      '<span style="font-size:0.7rem;font-weight:600;color:var(--bx-text-muted);">' + esc(t.id) + '</span>' +
                      BX.Badge(t.priority, BX.utils.statusTone(t.priority), false) +
                    '</div>' +
                    '<div class="bx-task-title">' + esc(t.title) + '</div>' +
                    '<div style="font-size:0.72rem;color:var(--bx-text-muted);display:flex;align-items:center;gap:5px;">' +
                      BX.Icon('building-2', { size: 12 }) + '<span>' + esc(proj ? proj.name : '') + '</span>' +
                    '</div>' +
                    '<div class="bx-task-meta" style="padding-top:8px;border-top:1px solid var(--bx-border-subtle);">' +
                      '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<span class="bx-avatar-chip" style="width:24px;height:24px;font-size:0.62rem;margin:0;background:' + esc(member.color) + '">' + esc(member.initials) + '</span>' +
                        '<span>' + esc(t.due) + '</span>' +
                      '</div>' +
                      '<div style="display:flex;gap:4px;">' +
                        (prevCol ? '<button type="button" class="bx-icon-btn" style="width:26px;height:26px;" title="Move to ' + esc(prevCol) + '" data-move-task="' + esc(t.id) + '" data-move-to="' + esc(prevCol) + '">' + BX.Icon('chevron-left', { size: 14 }) + '</button>' : '') +
                        (nextCol ? '<button type="button" class="bx-icon-btn" style="width:26px;height:26px;" title="Move to ' + esc(nextCol) + '" data-move-task="' + esc(t.id) + '" data-move-to="' + esc(nextCol) + '">' + BX.Icon('chevron-right', { size: 14 }) + '</button>' : '') +
                      '</div>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>'
          );
        }).join('') +
      '</div>';

    return '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:20px;">' + toolbar + board + '</div>';
  };
})(window.BUILDX);
