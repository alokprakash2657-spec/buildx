/* ==========================================================================
   BUILDX Overview Dashboard View
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.OverviewView = function(state) {
    var brand = BX.DATA.brand;
    var flagship = state.projects[0];
    var totalBudget = state.projects.reduce(function(acc, p) { return acc + p.budget; }, 0);
    var totalSpent = state.projects.reduce(function(acc, p) { return acc + p.spent; }, 0);
    var openRfis = state.projects.reduce(function(acc, p) { return acc + p.openRfis; }, 0);
    var series = state.chartRange === '1Y' ? BX.DATA.budgetMonthly1Y : BX.DATA.budgetMonthly6M;
    var isDark = state.theme === 'dark';

    var heroHtml =
      '<section class="bx-hero">' +
        '<img class="bx-hero-bg" src="' + esc(brand.heroImage) + '" alt="BUILDX Flagship Construction Site" onerror="this.onerror=null;this.src=\'' + esc(brand.heroFallback) + '\';" />' +
        '<div class="bx-hero-overlay"></div>' +
        '<div class="bx-hero-content">' +
          '<div class="bx-hero-left">' +
            '<div class="bx-hero-eyebrow"><span class="bx-live-dot"></span><span>Live Portfolio Telemetry • Q4 2026</span></div>' +
            '<h2 class="bx-hero-title">Build Your Dream.<br/>We Manage The Rest.</h2>' +
            '<p class="bx-hero-tagline">Real-time field execution, cost control, and architectural milestone tracking across every active BUILDX construction site.</p>' +
            '<div class="bx-hero-actions">' +
              BX.Button({ label: 'New Project', variant: 'accent', icon: 'plus', attrs: 'data-action="new-project"' }) +
              '<button type="button" class="bx-hero-glass-btn" data-nav="projects">' + BX.Icon('folder-kanban', { size: 16 }) + '<span>Explore Portfolio</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="bx-hero-spotlight">' +
            '<div class="bx-hero-spotlight-top">' +
              '<span>FLAGSHIP SITE SPOTLIGHT</span>' +
              BX.Badge(flagship.status) +
            '</div>' +
            '<div class="bx-hero-spotlight-name">' + esc(flagship.name) + '</div>' +
            BX.ProgressBar(flagship.progress, { label: flagship.phase, tone: 'orange' }) +
            '<div class="bx-hero-spotlight-meta">' +
              '<span>' + esc(flagship.location) + '</span>' +
              '<span>Due ' + esc(flagship.dueDate) + '</span>' +
            '</div>' +
            '<button type="button" class="bx-hero-glass-btn" style="justify-content:center;height:34px;font-size:0.78rem;" data-open-project="' + esc(flagship.id) + '">' +
              '<span>Inspect Site Progress</span>' + BX.Icon('chevron-right', { size: 15 }) +
            '</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    var kpiHtml =
      '<section class="bx-grid-4">' +
        BX.StatCard({ icon: 'building-2', iconTone: '', label: 'Active Builds', value: state.projects.length, trend: '+2 this quarter', trendTone: 'success', subtext: 'Across Commercial, Residential & Civil' }) +
        BX.StatCard({ icon: 'dollar-sign', iconTone: 'orange', label: 'Portfolio Budget', value: BX.utils.formatCurrency(totalBudget), trend: Math.round((totalSpent / totalBudget) * 100) + '% utilized', trendTone: 'accent', subtext: BX.utils.formatCurrency(totalSpent) + ' disbursed to date' }) +
        BX.StatCard({ icon: 'trending-up', iconTone: 'info', label: 'On-Schedule Rate', value: '94.2%', trend: '+3.1% vs baseline', trendTone: 'info', subtext: '38 of 40 milestones hit on time' }) +
        BX.StatCard({ icon: 'shield-check', iconTone: 'success', label: 'Safety & RFIs', value: '99.5%', trend: openRfis + ' Open RFIs', trendTone: openRfis > 10 ? 'warning' : 'success', subtext: 'Zero lost-time incidents (184 days)' }) +
      '</section>';

    var analyticsHtml =
      '<section class="bx-grid-analytics">' +
        '<article class="bx-card bx-card-pad">' +
          '<div class="bx-card-header">' +
            '<div><h3 class="bx-card-title">CapEx Forecast vs. Actual Spend</h3><p class="bx-card-subtitle">Monthly capital deployment across active construction sites ($M)</p></div>' +
            '<div class="bx-tabs">' +
              '<button type="button" class="bx-tab' + (state.chartRange === '6M' ? ' is-active' : '') + '" data-chart-range="6M">6M</button>' +
              '<button type="button" class="bx-tab' + (state.chartRange === '1Y' ? ' is-active' : '') + '" data-chart-range="1Y">1Y</button>' +
            '</div>' +
          '</div>' +
          BX.SpendBarChart(series, isDark) +
        '</article>' +
        '<article class="bx-card bx-card-pad">' +
          '<div class="bx-card-header">' +
            '<div><h3 class="bx-card-title">Workstream Allocation</h3><p class="bx-card-subtitle">Active resource distribution by trade phase</p></div>' +
            BX.Badge('Live', 'accent') +
          '</div>' +
          BX.PhaseDonutChart(BX.DATA.phaseDistribution, isDark) +
        '</article>' +
      '</section>';

    var projectsGridHtml =
      '<section>' +
        '<div class="bx-section-bar" style="margin-bottom:16px;">' +
          '<div><h3 class="bx-section-title">Featured Active Projects</h3><p class="bx-card-subtitle">Click any project card to inspect structural milestones, RFIs, and budget telemetry</p></div>' +
          BX.Button({ label: 'View All (' + state.projects.length + ')', variant: 'secondary', size: 'sm', icon: 'chevron-right', attrs: 'data-nav="projects"' }) +
        '</div>' +
        '<div class="bx-grid-3">' +
          state.projects.slice(0, 3).map(BX.ProjectCard).join('') +
        '</div>' +
      '</section>';

    var opsHtml =
      '<section class="bx-grid-ops">' +
        '<article class="bx-card bx-card-pad">' +
          '<div class="bx-card-header">' +
            '<div><h3 class="bx-card-title">Master Schedule Timeline</h3><p class="bx-card-subtitle">Portfolio phase completion &amp; target handover dates</p></div>' +
            BX.Button({ label: 'Tasks Board', variant: 'ghost', size: 'sm', attrs: 'data-nav="tasks"' }) +
          '</div>' +
          '<div>' +
            state.projects.slice(0, 4).map(function(p) {
              var col = p.status === 'At Risk' ? 'var(--bx-warning)' : p.status === 'Ahead' ? 'var(--bx-success)' : 'var(--bx-orange)';
              return (
                '<div class="bx-timeline-row">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;">' +
                    '<strong style="color:var(--bx-text-primary);cursor:pointer;" data-open-project="' + esc(p.id) + '">' + esc(p.name) + '</strong>' +
                    '<span style="color:var(--bx-text-muted);font-size:0.74rem;">' + p.progress + '% • ' + esc(p.dueDate) + '</span>' +
                  '</div>' +
                  '<div class="bx-timeline-track">' +
                    '<div class="bx-timeline-bar" style="left:0;width:' + p.progress + '%;background:' + col + '"></div>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</article>' +
        '<article class="bx-card bx-card-pad">' +
          '<div class="bx-card-header">' +
            '<div><h3 class="bx-card-title">Field Activity Feed</h3><p class="bx-card-subtitle">Latest site inspections, deliveries &amp; approvals</p></div>' +
          '</div>' +
          '<div class="bx-feed">' +
            state.activities.slice(0, 4).map(function(act) {
              var iconName = act.type === 'delivery' ? 'truck' : act.type === 'rfi' ? 'alert-triangle' : act.type === 'budget' ? 'dollar-sign' : 'check-circle';
              var tone = BX.utils.statusTone(act.badge);
              return (
                '<div class="bx-feed-item">' +
                  '<div class="bx-feed-icon bx-badge-' + tone + '">' + BX.Icon(iconName, { size: 16 }) + '</div>' +
                  '<div style="flex:1;min-width:0;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                      '<span style="font-size:0.81rem;font-weight:600;color:var(--bx-text-primary);">' + esc(act.title) + '</span>' +
                      BX.Badge(act.badge, tone, false) +
                    '</div>' +
                    '<div style="font-size:0.74rem;color:var(--bx-text-muted);margin-top:2px;">' + esc(act.detail) + ' • ' + esc(act.time) + '</div>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</article>' +
      '</section>';

    return '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:24px;">' + heroHtml + kpiHtml + analyticsHtml + projectsGridHtml + opsHtml + '</div>';
  };
})(window.BUILDX);
