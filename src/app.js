/* ==========================================================================
   BUILDX Main Application Controller & Event Delegation
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var appRoot = document.getElementById('app-root');
  var draggedTaskId = null;

  function render(state) {
    var cls = 'bx-app';
    if (state.sidebarCollapsed) cls += ' is-collapsed';
    if (state.mobileNavOpen) cls += ' is-mobile-nav-open';
    appRoot.className = cls;

    var viewHtml = '';
    switch (state.currentView) {
      case 'projects': viewHtml = BX.ProjectsView(state); break;
      case 'tasks':    viewHtml = BX.TasksView(state); break;
      case 'budget':   viewHtml = BX.BudgetView(state); break;
      case 'gallery':  viewHtml = BX.GalleryView(state); break;
      case 'team':     viewHtml = BX.TeamView(state); break;
      default:         viewHtml = BX.OverviewView(state); break;
    }

    appRoot.innerHTML =
      BX.Sidebar(state) +
      '<div class="bx-main-wrapper">' +
        BX.Topbar(state) +
        '<main class="bx-content">' + viewHtml + '</main>' +
      '</div>' +
      BX.MobileBottomNav(state) +
      BX.CommandPalette(state) +
      BX.ProjectDrawer(state);

    if (state.commandPaletteOpen) {
      BX.bindCommandPalette();
    }
    bindViewSpecificInputs(state);
    bindChartTooltips();
  }

  function bindViewSpecificInputs(state) {
    var projSearch = document.getElementById('bx-project-search');
    if (projSearch) {
      projSearch.addEventListener('input', function(e) {
        var val = e.target.value;
        var pos = e.target.selectionStart;
        BX.store.setState({ projectSearch: val });
        var next = document.getElementById('bx-project-search');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    var taskFilter = document.getElementById('bx-task-project-filter');
    if (taskFilter) {
      taskFilter.addEventListener('change', function(e) {
        BX.store.setState({ taskProjectFilter: e.target.value });
      });
    }
  }

  function bindChartTooltips() {
    var tip = document.getElementById('bx-spend-tooltip');
    if (!tip) return;
    var groups = document.querySelectorAll('.bx-chart-group');
    Array.prototype.forEach.call(groups, function(g) {
      g.addEventListener('mouseenter', function() {
        tip.textContent = g.getAttribute('data-tip-label');
        tip.style.left = g.getAttribute('data-tip-x') + '%';
        tip.style.top = g.getAttribute('data-tip-y') + '%';
        tip.classList.add('is-visible');
      });
      g.addEventListener('mouseleave', function() {
        tip.classList.remove('is-visible');
      });
    });
  }

  // Global Click Delegation
  document.addEventListener('click', function(e) {
    var target = e.target;

    var navBtn = target.closest('[data-nav]');
    if (navBtn) {
      BX.store.setState({
        currentView: navBtn.getAttribute('data-nav'),
        mobileNavOpen: false,
        notificationsOpen: false,
        selectedProjectId: null
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    var actionEl = target.closest('[data-action]');
    if (actionEl) {
      var act = actionEl.getAttribute('data-action');
      var st = BX.store.getState();
      if (act === 'toggle-collapse') BX.store.setState({ sidebarCollapsed: !st.sidebarCollapsed });
      if (act === 'open-mobile-nav') BX.store.setState({ mobileNavOpen: true });
      if (act === 'close-mobile-nav') BX.store.setState({ mobileNavOpen: false });
      if (act === 'toggle-theme') BX.store.toggleTheme();
      if (act === 'toggle-notifs') BX.store.setState({ notificationsOpen: !st.notificationsOpen });
      if (act === 'mark-notif-read') { BX.store.markAllNotificationsRead(); BX.toast.show('All alerts marked as read', 'check-circle'); }
      if (act === 'open-cmd') BX.store.setState({ commandPaletteOpen: true, notificationsOpen: false });
      if (act === 'close-cmd') {
        if (target === actionEl || actionEl.tagName === 'BUTTON') {
          BX.store.setState({ commandPaletteOpen: false });
        }
      }
      if (act === 'close-drawer') {
        if (target === actionEl || actionEl.tagName === 'BUTTON') {
          BX.store.setState({ selectedProjectId: null });
        }
      }
      if (act === 'new-project') BX.modal.openNewProject();
      if (act === 'new-task') BX.modal.openNewTask();
      return;
    }

    // Close notifications popover when clicking outside
    if (BX.store.getState().notificationsOpen && !target.closest('.bx-popover-wrap')) {
      BX.store.setState({ notificationsOpen: false });
    }

    if (target.closest('[data-close-modal="true"]') && (target.hasAttribute('data-close-modal') || target.closest('button[data-close-modal="true"]'))) {
      BX.modal.close();
      return;
    }

    var openProj = target.closest('[data-open-project]');
    if (openProj) {
      BX.store.setState({ selectedProjectId: openProj.getAttribute('data-open-project') });
      return;
    }

    var chartRange = target.closest('[data-chart-range]');
    if (chartRange) {
      BX.store.setState({ chartRange: chartRange.getAttribute('data-chart-range') });
      return;
    }

    var projFilter = target.closest('[data-proj-filter]');
    if (projFilter) {
      BX.store.setState({ projectFilter: projFilter.getAttribute('data-proj-filter') });
      return;
    }

    var projLayout = target.closest('[data-proj-layout]');
    if (projLayout) {
      BX.store.setState({ projectLayout: projLayout.getAttribute('data-proj-layout') });
      return;
    }

    var moveBtn = target.closest('[data-move-task]');
    if (moveBtn) {
      BX.store.moveTask(moveBtn.getAttribute('data-move-task'), moveBtn.getAttribute('data-move-to'));
      return;
    }

    var invBtn = target.closest('[data-approve-inv]');
    if (invBtn) {
      BX.store.approveInvoice(invBtn.getAttribute('data-approve-inv'));
      return;
    }

    var galBtn = target.closest('[data-open-gallery]');
    if (galBtn) {
      var id = galBtn.getAttribute('data-open-gallery');
      var item = BX.DATA.gallery.find(function(g) { return g.id === id; });
      if (item) BX.modal.openLightbox(item);
      return;
    }

    var pingBtn = target.closest('[data-ping-member]');
    if (pingBtn) {
      BX.toast.show('Dispatch notification sent to ' + pingBtn.getAttribute('data-ping-member'), 'mail');
    }
  });

  // Drag & Drop for Kanban Board
  document.addEventListener('dragstart', function(e) {
    var card = e.target.closest('[data-drag-task]');
    if (card) {
      draggedTaskId = card.getAttribute('data-drag-task');
      e.dataTransfer.effectAllowed = 'move';
    }
  });

  document.addEventListener('dragover', function(e) {
    var col = e.target.closest('[data-drop-col]');
    if (col) {
      e.preventDefault();
      col.classList.add('is-drag-over');
    }
  });

  document.addEventListener('dragleave', function(e) {
    var col = e.target.closest('[data-drop-col]');
    if (col) col.classList.remove('is-drag-over');
  });

  document.addEventListener('drop', function(e) {
    var col = e.target.closest('[data-drop-col]');
    if (col && draggedTaskId) {
      e.preventDefault();
      col.classList.remove('is-drag-over');
      BX.store.moveTask(draggedTaskId, col.getAttribute('data-drop-col'));
      draggedTaskId = null;
    }
  });

  // Keyboard Shortcuts (Ctrl+K / Cmd+K & Escape)
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      var st = BX.store.getState();
      BX.store.setState({ commandPaletteOpen: !st.commandPaletteOpen });
    } else if (e.key === 'Escape') {
      BX.modal.close();
      BX.store.setState({ commandPaletteOpen: false, selectedProjectId: null, notificationsOpen: false, mobileNavOpen: false });
    }
  });

  BX.store.subscribe(render);
  render(BX.store.getState());
})(window.BUILDX);
