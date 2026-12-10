/* ==========================================================================
   BUILDX Topbar (Glassmorphic Header, Quick Search, Dark Mode, Notifications)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var VIEW_META = {
    overview: { title: 'Executive Overview', subtitle: 'Build Your Dream. We Manage The Rest.' },
    projects: { title: 'Construction Portfolio', subtitle: 'Track active builds, milestones, and handover schedules' },
    tasks: { title: 'Field Tasks & RFIs', subtitle: 'Coordinate inspections, punch lists, and engineering sign-offs' },
    budget: { title: 'Budget & Cost Control', subtitle: 'CapEx allocation, vendor draw requests, and cash flow' },
    gallery: { title: 'Site Progress Gallery', subtitle: 'High-resolution field photography and drone progress logs' },
    team: { title: 'Team & Subcontractors', subtitle: 'Site superintendents, structural leads, and trade partners' }
  };

  BX.Topbar = function(state) {
    var esc = BX.utils.esc;
    var meta = VIEW_META[state.currentView] || VIEW_META.overview;
    var unreadCount = state.notifications.filter(function(n) { return n.unread; }).length;
    var isDark = state.theme === 'dark';

    var notifPopover = '';
    if (state.notificationsOpen) {
      notifPopover =
        '<div class="bx-popover" role="dialog" aria-label="Notifications">' +
          '<div style="padding:14px 16px;border-bottom:1px solid var(--bx-border);display:flex;align-items:center;justify-content:space-between;">' +
            '<strong style="font-size:0.86rem;">Site Alerts</strong>' +
            '<button type="button" data-action="mark-notif-read" style="font-size:0.74rem;color:var(--bx-orange);font-weight:600;">Mark all read</button>' +
          '</div>' +
          '<div style="padding:8px;">' +
            state.notifications.map(function(n) {
              return (
                '<div style="padding:10px 12px;border-radius:10px;display:flex;gap:10px;align-items:flex-start;background:' + (n.unread ? 'var(--bx-orange-soft)' : 'transparent') + ';margin-bottom:4px;">' +
                  '<span style="width:8px;height:8px;border-radius:50%;margin-top:6px;flex-shrink:0;background:' + (n.unread ? 'var(--bx-orange)' : 'var(--bx-border-strong)') + '"></span>' +
                  '<div><div style="font-size:0.8rem;font-weight:500;color:var(--bx-text-primary);">' + esc(n.title) + '</div>' +
                  '<div style="font-size:0.7rem;color:var(--bx-text-muted);margin-top:2px;">' + esc(n.time) + '</div></div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    return (
      '<header class="bx-topbar">' +
        '<div class="bx-topbar-left">' +
          '<button type="button" class="bx-mobile-menu-btn" data-action="open-mobile-nav" aria-label="Open menu">' +
            BX.Icon('menu', { size: 19 }) +
          '</button>' +
          '<div class="bx-page-heading">' +
            '<h1 class="bx-page-title">' + esc(meta.title) + '</h1>' +
            '<p class="bx-page-subtitle">' + esc(meta.subtitle) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="bx-topbar-actions">' +
          '<button type="button" class="bx-search-trigger" data-action="open-cmd" aria-label="Quick search">' +
            BX.Icon('search', { size: 15 }) +
            '<span>Search projects, RFIs...</span>' +
            '<kbd class="bx-kbd">Ctrl K</kbd>' +
          '</button>' +
          '<button type="button" class="bx-icon-btn" data-action="toggle-theme" title="' + (isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode') + '" aria-label="Toggle dark mode">' +
            BX.Icon(isDark ? 'sun' : 'moon', { size: 18 }) +
          '</button>' +
          '<div class="bx-popover-wrap">' +
            '<button type="button" class="bx-icon-btn" data-action="toggle-notifs" aria-label="Notifications">' +
              BX.Icon('bell', { size: 18 }) +
              (unreadCount > 0 ? '<span class="bx-notif-dot"></span>' : '') +
            '</button>' +
            notifPopover +
          '</div>' +
          '<button type="button" class="bx-user-pill" data-nav="team" title="Principal Director Profile">' +
            '<span class="bx-user-avatar">MV</span>' +
            '<span class="bx-user-meta"><span class="bx-user-name">Marcus Vance</span><span class="bx-user-role">Principal Director</span></span>' +
          '</button>' +
        '</div>' +
      '</header>'
    );
  };
})(window.BUILDX);
