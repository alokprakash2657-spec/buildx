/* ==========================================================================
   Reusable Modal Component (New Project, New Task, Image Lightbox)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.modal = {
    close: function() {
      var root = document.getElementById('modal-root');
      if (root) root.innerHTML = '';
    },

    openNewProject: function() {
      var root = document.getElementById('modal-root');
      root.innerHTML =
        '<div class="bx-overlay" data-close-modal="true">' +
          '<form class="bx-modal" id="bx-new-project-form">' +
            '<div class="bx-modal-head">' +
              '<div><h3 class="bx-card-title">Launch New Construction Project</h3><p class="bx-card-subtitle">Create a tracked site workspace in BUILDX</p></div>' +
              '<button type="button" class="bx-icon-btn" data-close-modal="true" aria-label="Close modal">' + BX.Icon('x', { size: 18 }) + '</button>' +
            '</div>' +
            '<div class="bx-modal-body">' +
              '<div class="bx-field"><label class="bx-label">Project Name</label><input required name="name" class="bx-input" placeholder="e.g., Meridian Corporate Plaza" /></div>' +
              '<div class="bx-grid-2">' +
                '<div class="bx-field"><label class="bx-label">Client / Owner</label><input required name="client" class="bx-input" placeholder="e.g., Summit Realty Group" /></div>' +
                '<div class="bx-field"><label class="bx-label">Category</label>' +
                  '<select name="category" class="bx-select">' +
                    '<option value="Commercial">Commercial</option>' +
                    '<option value="Residential">Residential</option>' +
                    '<option value="Infrastructure">Infrastructure</option>' +
                    '<option value="Industrial">Industrial</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="bx-grid-2">' +
                '<div class="bx-field"><label class="bx-label">Site Location</label><input required name="location" class="bx-input" placeholder="e.g., Dallas, TX" /></div>' +
                '<div class="bx-field"><label class="bx-label">Allocated Budget (USD)</label><input required name="budget" type="number" min="100000" step="50000" value="8500000" class="bx-input" /></div>' +
              '</div>' +
              '<div class="bx-grid-2">' +
                '<div class="bx-field"><label class="bx-label">Target Handover</label><input required name="dueDate" class="bx-input" value="Oct 15, 2028" /></div>' +
                '<div class="bx-field"><label class="bx-label">Initial Status</label>' +
                  '<select name="status" class="bx-select">' +
                    '<option value="Planning">Planning</option>' +
                    '<option value="On Track">On Track</option>' +
                    '<option value="Ahead">Ahead</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="bx-modal-foot">' +
              BX.Button({ label: 'Cancel', variant: 'secondary', attrs: 'data-close-modal="true"' }) +
              BX.Button({ label: 'Create Project', variant: 'accent', type: 'submit', icon: 'plus' }) +
            '</div>' +
          '</form>' +
        '</div>';

      document.getElementById('bx-new-project-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var fd = new FormData(e.target);
        BX.store.addProject({
          name: fd.get('name'),
          client: fd.get('client'),
          category: fd.get('category'),
          location: fd.get('location'),
          budget: fd.get('budget'),
          dueDate: fd.get('dueDate'),
          status: fd.get('status')
        });
        BX.modal.close();
      });
    },

    openNewTask: function() {
      var state = BX.store.getState();
      var root = document.getElementById('modal-root');
      var projOpts = state.projects.map(function(p) {
        return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>';
      }).join('');
      var memberOpts = BX.DATA.team.map(function(m) {
        return '<option value="' + esc(m.id) + '">' + esc(m.name) + ' (' + esc(m.role) + ')</option>';
      }).join('');

      root.innerHTML =
        '<div class="bx-overlay" data-close-modal="true">' +
          '<form class="bx-modal" id="bx-new-task-form">' +
            '<div class="bx-modal-head">' +
              '<div><h3 class="bx-card-title">Create Field Task / RFI</h3><p class="bx-card-subtitle">Assign site inspections, RFIs, or trade deliverables</p></div>' +
              '<button type="button" class="bx-icon-btn" data-close-modal="true" aria-label="Close modal">' + BX.Icon('x', { size: 18 }) + '</button>' +
            '</div>' +
            '<div class="bx-modal-body">' +
              '<div class="bx-field"><label class="bx-label">Task Title</label><input required name="title" class="bx-input" placeholder="e.g., Inspect rooftop HVAC curb flashing" /></div>' +
              '<div class="bx-field"><label class="bx-label">Project Site</label><select name="projectId" class="bx-select">' + projOpts + '</select></div>' +
              '<div class="bx-grid-2">' +
                '<div class="bx-field"><label class="bx-label">Status Column</label>' +
                  '<select name="status" class="bx-select">' +
                    '<option value="Backlog">Backlog</option>' +
                    '<option value="In Progress" selected>In Progress</option>' +
                    '<option value="Site Inspection">Site Inspection</option>' +
                    '<option value="Completed">Completed</option>' +
                  '</select>' +
                '</div>' +
                '<div class="bx-field"><label class="bx-label">Priority</label>' +
                  '<select name="priority" class="bx-select">' +
                    '<option value="Low">Low</option>' +
                    '<option value="Medium" selected>Medium</option>' +
                    '<option value="High">High</option>' +
                    '<option value="Critical">Critical</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div class="bx-grid-2">' +
                '<div class="bx-field"><label class="bx-label">Assignee</label><select name="assigneeId" class="bx-select">' + memberOpts + '</select></div>' +
                '<div class="bx-field"><label class="bx-label">Due Date</label><input name="due" class="bx-input" value="Dec 24" /></div>' +
              '</div>' +
            '</div>' +
            '<div class="bx-modal-foot">' +
              BX.Button({ label: 'Cancel', variant: 'secondary', attrs: 'data-close-modal="true"' }) +
              BX.Button({ label: 'Add Task', variant: 'accent', type: 'submit', icon: 'plus' }) +
            '</div>' +
          '</form>' +
        '</div>';

      document.getElementById('bx-new-task-form').addEventListener('submit', function(e) {
        e.preventDefault();
        var fd = new FormData(e.target);
        BX.store.addTask({
          title: fd.get('title'),
          projectId: fd.get('projectId'),
          status: fd.get('status'),
          priority: fd.get('priority'),
          assigneeId: fd.get('assigneeId'),
          due: fd.get('due')
        });
        BX.modal.close();
      });
    },

    openLightbox: function(item) {
      var root = document.getElementById('modal-root');
      root.innerHTML =
        '<div class="bx-overlay" data-close-modal="true">' +
          '<div class="bx-modal bx-modal-lg">' +
            '<div class="bx-modal-head">' +
              '<div><h3 class="bx-card-title">' + esc(item.title) + '</h3><p class="bx-card-subtitle">' + esc(item.project) + ' • ' + esc(item.phase) + ' • ' + esc(item.date) + '</p></div>' +
              '<button type="button" class="bx-icon-btn" data-close-modal="true" aria-label="Close preview">' + BX.Icon('x', { size: 18 }) + '</button>' +
            '</div>' +
            '<div style="background:#06101C;max-height:70vh;overflow:hidden;">' +
              '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" style="width:100%;max-height:65vh;object-fit:cover;" onerror="this.onerror=null;this.src=\'' + esc(item.fallback) + '\';" />' +
            '</div>' +
          '</div>' +
        '</div>';
    }
  };
})(window.BUILDX);
