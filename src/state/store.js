/* ==========================================================================
   BUILDX Reactive State Store
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var data = BX.DATA;

  var savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('buildx_theme') || document.documentElement.getAttribute('data-theme') || 'light';
  } catch (e) {}

  var state = {
    currentView: 'overview',
    theme: savedTheme,
    sidebarCollapsed: false,
    mobileNavOpen: false,
    projectFilter: 'All',
    projectSearch: '',
    projectLayout: 'grid', // 'grid' | 'table'
    taskProjectFilter: 'All',
    chartRange: '6M',
    selectedProjectId: null,
    commandPaletteOpen: false,
    notificationsOpen: false,
    projects: JSON.parse(JSON.stringify(data.projects)),
    tasks: JSON.parse(JSON.stringify(data.tasks)),
    invoices: JSON.parse(JSON.stringify(data.invoices)),
    notifications: JSON.parse(JSON.stringify(data.notifications)),
    activities: JSON.parse(JSON.stringify(data.activities))
  };

  var listeners = [];

  BX.store = {
    getState: function() {
      return state;
    },
    subscribe: function(fn) {
      listeners.push(fn);
      return function() {
        listeners = listeners.filter(function(item) { return item !== fn; });
      };
    },
    setState: function(patch) {
      Object.keys(patch).forEach(function(key) {
        state[key] = patch[key];
      });
      if (patch.theme) {
        document.documentElement.setAttribute('data-theme', patch.theme);
        try { localStorage.setItem('buildx_theme', patch.theme); } catch (e) {}
      }
      listeners.forEach(function(fn) { fn(state); });
    },
    toggleTheme: function() {
      var next = state.theme === 'dark' ? 'light' : 'dark';
      BX.store.setState({ theme: next });
      if (BX.toast) {
        BX.toast.show(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'moon');
      }
    },
    addProject: function(projectInput) {
      var idNum = 107 + state.projects.length;
      var newProj = {
        id: 'PRJ-' + idNum,
        name: projectInput.name,
        client: projectInput.client || 'Private Development',
        category: projectInput.category || 'Commercial',
        location: projectInput.location || 'Austin, TX',
        status: projectInput.status || 'Planning',
        progress: Number(projectInput.progress) || 12,
        budget: Number(projectInput.budget) || 5000000,
        spent: Math.round((Number(projectInput.budget) || 5000000) * 0.12),
        dueDate: projectInput.dueDate || 'Dec 20, 2027',
        phase: 'Site Mobilization & Permits',
        image: 'https://images.unsplash.com/photo-1565621758117-7d6d460476f7?w=1200&q=80&auto=format&fit=crop',
        fallback: 'assets/images/project-fallback.svg',
        teamIds: ['tm-1', 'tm-2', 'tm-3'],
        safetyScore: '100%',
        openRfis: 0,
        milestones: [
          { name: 'Permits & Site Prep', pct: 65 },
          { name: 'Foundation Works', pct: 0 },
          { name: 'Superstructure', pct: 0 },
          { name: 'MEP & Fit-Out', pct: 0 }
        ]
      };
      var updated = [newProj].concat(state.projects);
      var newAct = [{
        id: 'act-' + Date.now(),
        type: 'inspection',
        title: 'New Project Created: ' + newProj.name,
        detail: newProj.location + ' • Budget ' + BX.utils.formatCurrency(newProj.budget),
        time: 'Just now',
        badge: 'New'
      }].concat(state.activities);

      BX.store.setState({ projects: updated, activities: newAct });
      if (BX.toast) BX.toast.show('Project "' + newProj.name + '" added to portfolio', 'check-circle');
    },
    addTask: function(taskInput) {
      var idNum = 410 + state.tasks.length;
      var newTask = {
        id: 'TSK-' + idNum,
        title: taskInput.title,
        projectId: taskInput.projectId || state.projects[0].id,
        status: taskInput.status || 'Backlog',
        priority: taskInput.priority || 'Medium',
        assigneeId: taskInput.assigneeId || 'tm-1',
        due: taskInput.due || 'Dec 22'
      };
      BX.store.setState({ tasks: [newTask].concat(state.tasks) });
      if (BX.toast) BX.toast.show('Field task created: ' + newTask.id, 'check-circle');
    },
    moveTask: function(taskId, nextStatus) {
      var updated = state.tasks.map(function(t) {
        return t.id === taskId ? Object.assign({}, t, { status: nextStatus }) : t;
      });
      BX.store.setState({ tasks: updated });
      if (BX.toast) BX.toast.show('Moved ' + taskId + ' to ' + nextStatus, 'layers');
    },
    approveInvoice: function(invoiceId) {
      var updated = state.invoices.map(function(inv) {
        return inv.id === invoiceId ? Object.assign({}, inv, { status: 'Approved' }) : inv;
      });
      BX.store.setState({ invoices: updated });
      if (BX.toast) BX.toast.show(invoiceId + ' approved for disbursement', 'check-circle');
    },
    markAllNotificationsRead: function() {
      var updated = state.notifications.map(function(n) {
        return Object.assign({}, n, { unread: false });
      });
      BX.store.setState({ notifications: updated });
    }
  };

  BX.utils = {
    esc: function(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    formatCurrency: function(val) {
      if (val >= 1000000) return '$' + (val / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
      if (val >= 1000) return '$' + Math.round(val / 1000) + 'K';
      return '$' + val;
    },
    formatFullCurrency: function(val) {
      return '$' + Number(val).toLocaleString('en-US');
    },
    getMember: function(id) {
      return data.team.find(function(m) { return m.id === id; }) || data.team[0];
    },
    getProject: function(id) {
      return state.projects.find(function(p) { return p.id === id; }) || state.projects[0];
    },
    statusTone: function(status) {
      switch (status) {
        case 'On Track':
        case 'Paid':
        case 'Approved':
        case 'Completed':
        case 'Passed':
        case 'On Site':
          return 'success';
        case 'Ahead':
        case 'Active':
        case 'Logistics':
          return 'info';
        case 'At Risk':
        case 'Critical':
        case 'Urgent':
          return 'danger';
        case 'Pending':
        case 'Site Inspection':
        case 'High':
        case 'In Review':
          return 'warning';
        case 'In Progress':
        case 'New':
          return 'accent';
        default:
          return 'neutral';
      }
    }
  };
})(window.BUILDX);
