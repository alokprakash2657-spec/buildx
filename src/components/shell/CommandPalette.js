/* ==========================================================================
   BUILDX Command Palette (Ctrl+K / Cmd+K Quick Search & Navigation)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.CommandPalette = function(state) {
    if (!state.commandPaletteOpen) return '';
    return (
      '<div class="bx-overlay" data-action="close-cmd">' +
        '<div class="bx-cmd-box">' +
          '<div class="bx-cmd-input-row">' +
            BX.Icon('search', { size: 18 }) +
            '<input id="bx-cmd-input" class="bx-cmd-input" type="text" placeholder="Type a project name, task, or command (e.g., Dark Mode, Tower)..." autofocus />' +
            '<kbd class="bx-kbd">ESC</kbd>' +
          '</div>' +
          '<div class="bx-cmd-list" id="bx-cmd-results"></div>' +
        '</div>' +
      '</div>'
    );
  };

  BX.bindCommandPalette = function() {
    var input = document.getElementById('bx-cmd-input');
    var list = document.getElementById('bx-cmd-results');
    if (!input || !list) return;

    var renderItems = function(query) {
      var q = (query || '').toLowerCase().trim();
      var state = BX.store.getState();
      var commands = [
        { label: 'Create New Construction Project', tag: 'Action', icon: 'plus', run: function() { BX.store.setState({ commandPaletteOpen: false }); BX.modal.openNewProject(); } },
        { label: 'Toggle Light / Dark Mode', tag: 'Appearance', icon: state.theme === 'dark' ? 'sun' : 'moon', run: function() { BX.store.setState({ commandPaletteOpen: false }); BX.store.toggleTheme(); } },
        { label: 'Go to Budget & Draw Requests', tag: 'Navigate', icon: 'wallet', run: function() { BX.store.setState({ commandPaletteOpen: false, currentView: 'budget' }); } },
        { label: 'Go to Field Tasks Kanban', tag: 'Navigate', icon: 'check-square', run: function() { BX.store.setState({ commandPaletteOpen: false, currentView: 'tasks' }); } }
      ];

      state.projects.forEach(function(p) {
        commands.push({
          label: p.name + ' (' + p.location + ')',
          tag: p.status,
          icon: 'building-2',
          run: function() { BX.store.setState({ commandPaletteOpen: false, selectedProjectId: p.id }); }
        });
      });

      var filtered = commands.filter(function(c) {
        return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.tag.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);

      if (!filtered.length) {
        list.innerHTML = '<div style="padding:24px;text-align:center;font-size:0.84rem;color:var(--bx-text-muted);">No matching projects or commands found.</div>';
        return;
      }

      list.innerHTML = filtered.map(function(item, idx) {
        return (
          '<button type="button" class="bx-cmd-item" data-cmd-idx="' + idx + '">' +
            '<span style="display:flex;align-items:center;gap:10px;">' + BX.Icon(item.icon, { size: 16 }) + '<span>' + esc(item.label) + '</span></span>' +
            '<span class="bx-badge bx-badge-neutral">' + esc(item.tag) + '</span>' +
          '</button>'
        );
      }).join('');

      Array.prototype.forEach.call(list.querySelectorAll('[data-cmd-idx]'), function(btn) {
        btn.addEventListener('click', function() {
          var idx = Number(btn.getAttribute('data-cmd-idx'));
          if (filtered[idx]) filtered[idx].run();
        });
      });
    };

    renderItems('');
    input.focus();
    input.addEventListener('input', function() {
      renderItems(input.value);
    });
  };
})(window.BUILDX);
