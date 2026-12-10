/* ==========================================================================
   BUILDX Site Progress Photography Gallery View
   ========================================================================== */
window.BUILDX = window.BUILDX || {};

(function(BX) {
  var esc = function(s) { return BX.utils.esc(s); };

  BX.GalleryView = function() {
    var items = BX.DATA.gallery;
    return (
      '<div class="bx-animate-view" style="display:flex;flex-direction:column;gap:20px;">' +
        '<div class="bx-section-bar">' +
          '<div><h3 class="bx-section-title">Field Photography &amp; Drone Inspection Logs</h3><p class="bx-card-subtitle">Click any site capture to open full-resolution inspection preview</p></div>' +
          BX.Badge(items.length + ' Verified Captures', 'info') +
        '</div>' +
        '<div class="bx-grid-3">' +
          items.map(function(item) {
            return (
              '<article class="bx-card bx-card-hover bx-gallery-card" data-open-gallery="' + esc(item.id) + '">' +
                '<div class="bx-gallery-img-wrap">' +
                  '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + esc(item.fallback) + '\';" />' +
                  '<div class="bx-gallery-caption">' +
                    '<div style="font-size:0.68rem;color:#FB923C;font-weight:600;">' + esc(item.phase) + ' • ' + esc(item.date) + '</div>' +
                    '<div style="font-size:0.84rem;font-weight:600;margin-top:2px;">' + esc(item.title) + '</div>' +
                  '</div>' +
                '</div>' +
                '<div style="padding:12px 16px;display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;color:var(--bx-text-muted);">' +
                  '<span>' + esc(item.project) + '</span>' +
                  '<span style="color:var(--bx-orange);font-weight:600;display:inline-flex;align-items:center;gap:4px;">Expand ' + BX.Icon('arrow-up-right', { size: 14 }) + '</span>' +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  };
})(window.BUILDX);
