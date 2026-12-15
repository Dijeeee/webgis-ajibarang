/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Script Halaman Daftar Desa
   Menampilkan seluruh desa dari data GIS asli dalam bentuk tabel & kartu,
   mendukung pencarian, pengurutan, dan tautan langsung ke Peta Wilayah.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  document.addEventListener('DOMContentLoaded', function () {
    var GIS = WebGIS.GISData;
    if (!GIS) return;

    var allVillages = GIS.getVillagesAlphabetical();
    var stats = GIS.getSummaryStats();

    var searchInput = document.getElementById('villages-search-input');
    var sortSelect = document.getElementById('villages-sort-select');
    var btnViewTable = document.getElementById('btn-view-table');
    var btnViewCards = document.getElementById('btn-view-cards');
    var tableWrap = document.getElementById('villages-table-container');
    var tableBody = document.getElementById('villages-table-body');
    var cardsGrid = document.getElementById('villages-cards-container');
    var emptyState = document.getElementById('villages-empty-state');
    var resetFilterBtn = document.getElementById('btn-reset-village-filter');
    var countBadge = document.getElementById('villages-count-badge');

    var summaryBadge = document.getElementById('villages-summary-meta');
    if (summaryBadge) {
      summaryBadge.textContent =
        stats.totalDesa +
        ' Desa Terpetakan · Total Penduduk ' +
        GIS.formatNumber(stats.totalPenduduk) +
        ' Jiwa · Total Luas ' +
        GIS.formatKm2(stats.totalLuasKm2) +
        ' km² (' +
        GIS.formatDecimal(stats.totalLuasHa, 2) +
        ' ha)';
    }

    var currentView = window.innerWidth < 768 ? 'cards' : 'table';

    function updateViewToggleButtons() {
      if (btnViewTable) btnViewTable.classList.toggle('is-active', currentView === 'table');
      if (btnViewCards) btnViewCards.classList.toggle('is-active', currentView === 'cards');
    }

    function getFilteredAndSorted() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var sortBy = sortSelect ? sortSelect.value : 'name-asc';

      var filtered = allVillages.filter(function (v) {
        if (!q) return true;
        return (
          v.nama.toLowerCase().indexOf(q) !== -1 ||
          v.kelDesa.toLowerCase().indexOf(q) !== -1 ||
          v.kodeKd.toLowerCase().indexOf(q) !== -1 ||
          v.kecamata.toLowerCase().indexOf(q) !== -1
        );
      });

      filtered.sort(function (a, b) {
        if (sortBy === 'name-desc') {
          return b.kelDesa.localeCompare(a.kelDesa, 'id');
        }
        if (sortBy === 'pop-desc') {
          return (b.jmlPend || 0) - (a.jmlPend || 0);
        }
        if (sortBy === 'area-desc') {
          return (b.luasWil || 0) - (a.luasWil || 0);
        }
        if (sortBy === 'code-asc') {
          return String(a.kodeKd).localeCompare(String(b.kodeKd), 'id');
        }
        return a.kelDesa.localeCompare(b.kelDesa, 'id');
      });

      return filtered;
    }

    function render() {
      var list = getFilteredAndSorted();
      updateViewToggleButtons();

      if (countBadge) {
        countBadge.textContent = 'Menampilkan ' + list.length + ' dari ' + allVillages.length + ' desa';
      }

      if (!list.length) {
        if (tableWrap) tableWrap.style.display = 'none';
        if (cardsGrid) cardsGrid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';

      if (currentView === 'table') {
        if (tableWrap) tableWrap.style.display = 'block';
        if (cardsGrid) cardsGrid.style.display = 'none';
      } else {
        if (tableWrap) tableWrap.style.display = 'none';
        if (cardsGrid) cardsGrid.style.display = 'grid';
      }

      if (tableBody) {
        var rowsHtml = '';
        for (var i = 0; i < list.length; i++) {
          var v = list[i];
          var pendTxt = v.jmlPend !== null ? GIS.formatNumber(v.jmlPend) + ' jiwa' : '-';
          var luasKm2Txt = GIS.formatKm2(v.luasKm2) + ' km²';
          var luasHaTxt = GIS.formatDecimal(v.luasHa, 2) + ' ha';

          rowsHtml +=
            '<tr>' +
              '<td class="tabular-nums" style="color:var(--color-text-muted); font-weight:600;">' + (i + 1) + '</td>' +
              '<td>' +
                '<div class="table-village-cell">' +
                  '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + '; width:14px; height:14px;"></span>' +
                  '<div>' +
                    '<div>' + GIS.escapeHtml(v.nama) + '</div>' +
                    '<div style="font-size:0.77rem; font-weight:500; color:var(--color-text-muted);">Kec. ' + GIS.escapeHtml(v.kecamata) + ', Kab. ' + GIS.escapeHtml(v.kabKota) + '</div>' +
                  '</div>' +
                '</div>' +
              '</td>' +
              '<td><code class="tabular-nums">' + GIS.escapeHtml(v.kodeKd) + '</code></td>' +
              '<td class="tabular-nums">' +
                '<div style="font-weight:650;">' + luasKm2Txt + '</div>' +
                '<div style="font-size:0.76rem; color:var(--color-text-muted);">Atribut GIS: LuasWil (' + luasHaTxt + ')</div>' +
              '</td>' +
              '<td class="tabular-nums" style="font-weight:650;">' + pendTxt + '</td>' +
              '<td style="text-align:right;">' +
                '<a class="btn btn-primary btn-sm" href="peta.html?desa=' + encodeURIComponent(v.kodeKd) + '">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg>' +
                  '<span>Lihat Peta</span>' +
                '</a>' +
              '</td>' +
            '</tr>';
        }
        tableBody.innerHTML = rowsHtml;
      }

      if (cardsGrid) {
        var cardsHtml = '';
        for (var j = 0; j < list.length; j++) {
          var item = list[j];
          var pendVal = item.jmlPend !== null ? GIS.formatNumber(item.jmlPend) + ' jiwa' : '-';
          var luasKm2Val = GIS.formatKm2(item.luasKm2) + ' km²';
          var luasHaVal = GIS.formatDecimal(item.luasHa, 2) + ' ha';

          cardsHtml +=
            '<article class="card card--interactive village-card">' +
              '<div class="village-card-header">' +
                '<div class="village-card-title-group">' +
                  '<span class="village-swatch" style="background:' + GIS.escapeHtml(item.hexColor) + ';"></span>' +
                  '<div>' +
                    '<h2 class="village-card-name">' + (j + 1) + '. ' + GIS.escapeHtml(item.nama) + '</h2>' +
                    '<div class="village-card-code">' + GIS.escapeHtml(item.kodeKd) + ' &middot; Kec. ' + GIS.escapeHtml(item.kecamata) + '</div>' +
                  '</div>' +
                '</div>' +
                '<span class="badge badge-neutral">' + GIS.escapeHtml(item.jenisKd) + '</span>' +
              '</div>' +
              '<div class="village-metrics">' +
                '<div>' +
                  '<div class="village-metric-label">Jumlah Penduduk</div>' +
                  '<div class="village-metric-value tabular-nums">' + pendVal + '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="village-metric-label">Luas Wilayah</div>' +
                  '<div class="village-metric-value tabular-nums">' + luasKm2Val + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="village-card-footer">' +
                '<span style="font-size:0.78rem; color:var(--color-text-muted);" class="tabular-nums">Atribut GIS: LuasWil (' + luasHaVal + ')</span>' +
                '<a class="btn btn-primary btn-sm" href="peta.html?desa=' + encodeURIComponent(item.kodeKd) + '">Lihat Peta &rarr;</a>' +
              '</div>' +
            '</article>';
        }
        cardsGrid.innerHTML = cardsHtml;
      }
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (sortSelect) sortSelect.addEventListener('change', render);

    if (btnViewTable) {
      btnViewTable.addEventListener('click', function () {
        currentView = 'table';
        render();
      });
    }

    if (btnViewCards) {
      btnViewCards.addEventListener('click', function () {
        currentView = 'cards';
        render();
      });
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'name-asc';
        render();
      });
    }

    render();
  });
})(window);
