/* ==========================================================================
   Reusable SVG Charts (Stripe-style Spend Bar Chart & Phase Donut Chart)
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.SpendBarChart = function(series, isDark) {
    var width = 560;
    var height = 225;
    var padLeft = 40;
    var padBottom = 30;
    var padTop = 14;
    var chartH = height - padBottom - padTop;
    var maxVal = 7.5;
    var groupW = (width - padLeft - 16) / series.length;
    var barW = 18;
    var gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(11,37,69,0.07)';
    var labelColor = isDark ? '#94A3B8' : '#64748B';
    var plannedColor = isDark ? '#3B82F6' : '#0B2545';
    var actualColor = '#F97316';

    var svg = '<div class="bx-chart-container">';
    svg += '<svg viewBox="0 0 ' + width + ' ' + height + '" style="width:100%;height:auto;overflow:visible" role="img" aria-label="Planned vs Actual Monthly Spend">';

    // Horizontal grid lines
    [0, 2.5, 5.0, 7.5].forEach(function(tick) {
      var y = padTop + chartH - (tick / maxVal) * chartH;
      svg += '<line x1="' + padLeft + '" y1="' + y + '" x2="' + (width - 8) + '" y2="' + y + '" stroke="' + gridColor + '" stroke-dasharray="3 3" />';
      svg += '<text x="' + (padLeft - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="' + labelColor + '" font-size="11" font-family="Poppins,sans-serif">$' + tick + 'M</text>';
    });

    // Bars
    series.forEach(function(item, idx) {
      var cx = padLeft + idx * groupW + groupW / 2;
      var hPlan = (item.planned / maxVal) * chartH;
      var hAct = (item.actual / maxVal) * chartH;
      var yPlan = padTop + chartH - hPlan;
      var yAct = padTop + chartH - hAct;

      svg += '<g class="bx-chart-group" data-tip-label="' + esc(item.label) + ': Planned $' + item.planned + 'M • Actual $' + item.actual + 'M" data-tip-x="' + ((cx / width) * 100).toFixed(1) + '" data-tip-y="' + ((Math.min(yPlan, yAct) / height) * 100).toFixed(1) + '">';
      svg += '<rect x="' + (cx - barW - 3) + '" y="' + yPlan + '" width="' + barW + '" height="' + hPlan + '" rx="5" fill="' + plannedColor + '" opacity="0.9" />';
      svg += '<rect x="' + (cx + 3) + '" y="' + yAct + '" width="' + barW + '" height="' + hAct + '" rx="5" fill="' + actualColor + '" />';
      svg += '<rect x="' + (cx - groupW / 2 + 4) + '" y="' + padTop + '" width="' + (groupW - 8) + '" height="' + chartH + '" fill="transparent" style="cursor:pointer" />';
      svg += '</g>';
      svg += '<text x="' + cx + '" y="' + (height - 8) + '" text-anchor="middle" fill="' + labelColor + '" font-size="11" font-weight="500" font-family="Poppins,sans-serif">' + esc(item.label) + '</text>';
    });

    svg += '</svg>';
    svg += '<div class="bx-chart-tooltip" id="bx-spend-tooltip"></div>';
    svg += '</div>';

    svg += '<div style="display:flex;align-items:center;gap:18px;margin-top:8px;font-size:0.76rem;color:var(--bx-text-muted);">';
    svg += '<span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:3px;background:' + plannedColor + '"></span>Planned CapEx</span>';
    svg += '<span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:3px;background:' + actualColor + '"></span>Actual Disbursement</span>';
    svg += '</div>';
    return svg;
  };

  BX.PhaseDonutChart = function(segments, isDark) {
    var size = 164;
    var strokeW = 20;
    var radius = (size - strokeW) / 2;
    var circumference = 2 * Math.PI * radius;
    var offset = 0;

    var svg = '<div class="bx-donut-layout">';
    svg += '<div style="position:relative;width:' + size + 'px;height:' + size + 'px;flex-shrink:0;margin:0 auto;">';
    svg += '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="transform:rotate(-90deg)">';
    svg += '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + radius + '" fill="none" stroke="' + (isDark ? 'rgba(255,255,255,0.07)' : '#EEF2F7') + '" stroke-width="' + strokeW + '" />';

    segments.forEach(function(seg) {
      var segLen = (seg.value / 100) * circumference;
      var col = isDark && seg.darkColor ? seg.darkColor : seg.color;
      svg += '<circle cx="' + (size / 2) + '" cy="' + (size / 2) + '" r="' + radius + '" fill="none" stroke="' + col + '" stroke-width="' + strokeW + '" stroke-dasharray="' + segLen + ' ' + circumference + '" stroke-dashoffset="-' + offset + '" stroke-linecap="butt" />';
      offset += segLen;
    });

    svg += '</svg>';
    svg += '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">';
    svg += '<span style="font-size:1.35rem;font-weight:700;color:var(--bx-text-primary);line-height:1.1">94.2%</span>';
    svg += '<span style="font-size:0.68rem;color:var(--bx-text-muted)">On-Schedule</span>';
    svg += '</div></div>';

    svg += '<div class="bx-donut-legend">';
    segments.forEach(function(seg) {
      var col = isDark && seg.darkColor ? seg.darkColor : seg.color;
      svg += '<div class="bx-legend-row">';
      svg += '<span class="bx-legend-left"><span class="bx-legend-swatch" style="background:' + col + '"></span><span>' + esc(seg.label) + '</span></span>';
      svg += '<strong style="color:var(--bx-text-primary)">' + seg.value + '%</strong>';
      svg += '</div>';
    });
    svg += '</div></div>';
    return svg;
  };
})(window.BUILDX);
