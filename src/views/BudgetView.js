/* ==========================================================================
   BUILDX Budget & Cost Control View (Stripe-style Financial Ledger)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.BudgetView = function(state) {
    var totalBudget = state.projects.reduce(function(acc, p) { return acc + p.budget; }, 0);
    var totalSpent = state.projects.reduce(function(acc, p) { return acc + p.spent; }, 0);
    var remaining = totalBudget - totalSpent;
    var pendingDraws = state.invoices.filter(function(i) { return i.status === 'Pending'; }).reduce(function(a, i) { return a + i.amount; }, 0);

    var categories = [
      { name: 'Structural Steel & Concrete', spent: 22400000, cap: 28000000, tone: '' },
      { name: 'MEP & Smart Grid Systems', spent: 13800000, cap: 18500000, tone: 'orange' },
      { name: 'Curtain Wall & Envelope', spent: 9900000, cap: 13200000, tone: 'success' },
      { name: 'Equipment, Cranes & Logistics', spent: 6870000, cap: 9500000, tone: 'warning' }
    ];

    return (
      '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:22px;">' +
        '<section class="bx-grid-4">' +
          BX.StatCard({ icon: 'wallet', label: 'Total Committed CapEx', value: BX.utils.formatCurrency(totalBudget), trend: '6 Projects', trendTone: 'info', subtext: 'Approved owner capital pool' }) +
          BX.StatCard({ icon: 'dollar-sign', iconTone: 'orange', label: 'Disbursed to Date', value: BX.utils.formatCurrency(totalSpent), trend: Math.round((totalSpent / totalBudget) * 100) + '% Drawn', trendTone: 'accent', subtext: 'Verified against site milestones' }) +
          BX.StatCard({ icon: 'trending-up', iconTone: 'success', label: 'Remaining Liquidity', value: BX.utils.formatCurrency(remaining), trend: 'Healthy Reserve', trendTone: 'success', subtext: 'Includes 8.5% contingency buffer' }) +
          BX.StatCard({ icon: 'clock', iconTone: 'info', label: 'Pending Draw Requests', value: BX.utils.formatCurrency(pendingDraws), trend: 'Action Needed', trendTone: 'warning', subtext: 'Subcontractor invoices awaiting sign-off' }) +
        '</section>' +
        '<section class="bx-card bx-card-pad">' +
          '<div class="bx-card-header"><div><h3 class="bx-card-title">Cost Category Utilization</h3><p class="bx-card-subtitle">Real-time trade spend against committed budgets</p></div></div>' +
          '<div class="bx-grid-2">' +
            categories.map(function(c) {
              var pct = Math.round((c.spent / c.cap) * 100);
              return (
                '<div style="padding:14px 16px;border-radius:12px;background:var(--bx-bg);border:1px solid var(--bx-border-subtle);">' +
                  '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:8px;">' +
                    '<strong>' + esc(c.name) + '</strong>' +
                    '<span style="color:var(--bx-text-muted);">' + BX.utils.formatCurrency(c.spent) + ' / ' + BX.utils.formatCurrency(c.cap) + '</span>' +
                  '</div>' +
                  BX.ProgressBar(pct, { hideHeader: true, tone: c.tone }) +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>' +
        '<section class="bx-card">' +
          '<div class="bx-card-pad" style="padding-bottom:10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">' +
            '<div><h3 class="bx-card-title">Subcontractor Draw Requests &amp; Invoices</h3><p class="bx-card-subtitle">Review and approve milestone-backed payments</p></div>' +
          '</div>' +
          '<div class="bx-table-wrap"><table class="bx-table">' +
            '<thead><tr><th>Invoice ID</th><th>Vendor / Trade Partner</th><th>Project</th><th>Category</th><th>Amount</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>' +
            '<tbody>' +
              state.invoices.map(function(inv) {
                var proj = BX.utils.getProject(inv.projectId);
                return (
                  '<tr>' +
                    '<td><strong style="color:var(--bx-text-primary);">' + esc(inv.id) + '</strong></td>' +
                    '<td>' + esc(inv.vendor) + '</td>' +
                    '<td>' + esc(proj ? proj.name : '') + '</td>' +
                    '<td>' + esc(inv.category) + '</td>' +
                    '<td><strong style="color:var(--bx-text-primary);">' + esc(BX.utils.formatFullCurrency(inv.amount)) + '</strong></td>' +
                    '<td>' + esc(inv.date) + '</td>' +
                    '<td>' + BX.Badge(inv.status) + '</td>' +
                    '<td>' + (inv.status === 'Pending'
                      ? BX.Button({ label: 'Approve Draw', variant: 'accent', size: 'sm', attrs: 'data-approve-inv="' + esc(inv.id) + '"' })
                      : '<span style="font-size:0.74rem;color:var(--bx-text-muted);">Verified</span>') +
                    '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table></div>' +
        '</section>' +
      '</div>'
    );
  };
})(window.BUILDX);
