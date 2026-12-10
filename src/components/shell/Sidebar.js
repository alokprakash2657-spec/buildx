/* ==========================================================================
   BUILDX Navigation Shell — Sidebar & Mobile Bottom Nav
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: 'layout-dashboard', group: 'Workspace' },
    { id: 'projects', label: 'Projects', icon: 'folder-kanban', group: 'Workspace', badgeKey: 'projects' },
    { id: 'tasks', label: 'Field Tasks', icon: 'check-square', group: 'Workspace', badgeKey: 'tasks' },
    { id: 'budget', label: 'Budget & Draws', icon: 'wallet', group: 'Financials' },
    { id: 'gallery', label: 'Site Gallery', icon: 'camera', group: 'Operations' },
    { id: 'team', label: 'Team & Trades', icon: 'users', group: 'Operations' }
  ];

  BX.Sidebar = function(state) {
    var esc = BX.utils.esc;
    var groups = ['Workspace', 'Financials', 'Operations'];
    var openTasks = state.tasks.filter(function(t) { return t.status !== 'Completed'; }).length;

    var navHtml = groups.map(function(group) {
      var items = NAV_ITEMS.filter(function(i) { return i.group === group; });
      return (
        '<div>' +
          '<div class="bx-sidebar-section-title">' + esc(group) + '</div>' +
          '<div class="bx-nav-list">' +
            items.map(function(item) {
              var active = state.currentView === item.id ? ' is-active' : '';
              var badge = '';
              if (item.badgeKey === 'projects') badge = '<span class="bx-nav-badge">' + state.projects.length + '</span>';
              if (item.badgeKey === 'tasks') badge = '<span class="bx-nav-badge">' + openTasks + '</span>';
              return (
                '<button type="button" class="bx-nav-item' + active + '" data-nav="' + esc(item.id) + '" title="' + esc(item.label) + '">' +
                  BX.Icon(item.icon, { size: 18 }) +
                  '<span class="bx-nav-label">' + esc(item.label) + '</span>' +
                  badge +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<aside class="bx-sidebar" aria-label="Primary Navigation">' +
        '<div class="bx-sidebar-brand">' +
          '<div class="bx-brand-lockup">' +
            '<div class="bx-brand-logo">' + BX.Icon('hard-hat', { size: 20, strokeWidth: 2 }) + '</div>' +
            '<div class="bx-brand-text">' +
              '<span class="bx-brand-name">BUILDX</span>' +
              '<span class="bx-brand-tag">Build Your Dream.</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="bx-sidebar-collapse-btn" data-action="toggle-collapse" title="Toggle sidebar">' +
            BX.Icon(state.sidebarCollapsed ? 'panel-left-open' : 'panel-left-close', { size: 17 }) +
          '</button>' +
        '</div>' +
        '<nav class="bx-sidebar-nav">' + navHtml + '</nav>' +
        '<div class="bx-sidebar-footer">' +
          '<div class="bx-sidebar-footer-card">' +
            '<div class="bx-sidebar-footer-title">' +
              '<span style="color:var(--bx-orange);display:inline-flex;">' + BX.Icon('shield-check', { size: 15 }) + '</span>' +
              '<span>Safety Compliance 99.5%</span>' +
            '</div>' +
            '<p class="bx-sidebar-footer-desc">All 6 active sites passed OSHA &amp; structural telemetry checks today.</p>' +
            BX.Button({ label: '+ New Project', variant: 'accent', size: 'sm', attrs: 'data-action="new-project" style="width:100%"' }) +
          '</div>' +
        '</div>' +
      '</aside>' +
      '<div class="bx-sidebar-backdrop" data-action="close-mobile-nav"></div>'
    );
  };

  BX.MobileBottomNav = function(state) {
    var quickItems = [
      { id: 'overview', label: 'Home', icon: 'layout-dashboard' },
      { id: 'projects', label: 'Projects', icon: 'folder-kanban' },
      { id: 'tasks', label: 'Tasks', icon: 'check-square' },
      { id: 'budget', label: 'Budget', icon: 'wallet' },
      { id: 'gallery', label: 'Site', icon: 'camera' }
    ];
    return (
      '<nav class="bx-mobile-bottom-nav" aria-label="Mobile Quick Navigation">' +
        quickItems.map(function(it) {
          var cls = state.currentView === it.id ? ' is-active' : '';
          return '<button type="button" class="bx-mobile-bottom-btn' + cls + '" data-nav="' + it.id + '">' + BX.Icon(it.icon, { size: 18 }) + '<span>' + it.label + '</span></button>';
        }).join('') +
      '</nav>'
    );
  };
})(window.BUILDX);
