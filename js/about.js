/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Script Halaman Tentang
   Menampilkan ringkasan audit data QGIS2WEB terbaru & identitas wilayah.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  document.addEventListener('DOMContentLoaded', function () {
    var GIS = WebGIS.GISData;
    var CONFIG = WebGIS.CONFIG;

    if (GIS) {
      var stats = GIS.getSummaryStats();
      var villages = GIS.getVillages();
      var pointLayers = GIS.getPointLayers();
      var boundary = GIS.getBoundaryLayer();

      var elLayerCount = document.getElementById('about-layer-count');
      var elCrs = document.getElementById('about-crs');
      var elAttrCount = document.getElementById('about-attr-count');
      var elLayerList = document.getElementById('about-layer-list');
      var extraLayers = GIS.getExtraLayers ? GIS.getExtraLayers() : [];

      if (elLayerCount) {
        elLayerCount.textContent =
          stats.totalVectorLayers +
          ' Layer Vektor (' +
          stats.totalDesa +
          ' Poligon Desa, ' +
          stats.totalPointLayers +
          ' Point Desa, ' +
          stats.totalBoundaryLayers +
          ' Batas Kecamatan, ' +
          stats.totalLineLayers +
          ' Jalan & Sungai, ' +
          stats.totalPoiLayers +
          ' Fasilitas/POI) + Google Maps';
      }
      if (elCrs) {
        elCrs.textContent = stats.crs + ' (WGS 84 Geographic)';
      }
      if (elAttrCount) {
        elAttrCount.textContent =
          stats.attributeCount +
          ' atribut per fitur desa (fid, kode_kd, kel_desa, JmlPend, LuasWil, dll.)';
      }
      if (elLayerList) {
        var badges = '';
        if (boundary) {
          badges +=
            '<span class="tech-chip">' +
              '<span class="color-dot" style="background:transparent; border:2px dashed #ff0000;"></span>' +
              '<span>' + GIS.escapeHtml(boundary.displayLabel) + '</span>' +
            '</span>';
        }
        for (var i = 0; i < villages.length; i++) {
          var v = villages[i];
          badges +=
            '<span class="tech-chip">' +
              '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
              '<span>' + GIS.escapeHtml(v.nama) + '</span>' +
            '</span>';
        }
        for (var p = 0; p < pointLayers.length; p++) {
          var pt = pointLayers[p];
          badges +=
            '<span class="tech-chip">' +
              '<span class="color-dot" style="background:' + GIS.escapeHtml(pt.hexColor) + ';"></span>' +
              '<span>' + GIS.escapeHtml(pt.displayLabel) + '</span>' +
            '</span>';
        }
        for (var e = 0; e < extraLayers.length; e++) {
          var ex = extraLayers[e];
          badges +=
            '<span class="tech-chip">' +
              '<span class="color-dot" style="background:' + GIS.escapeHtml(ex.hexColor) + ';"></span>' +
              '<span>' + GIS.escapeHtml(ex.displayLabel) + ' (' + GIS.formatNumber(ex.featureCount) + ')</span>' +
            '</span>';
        }
        elLayerList.innerHTML = badges;
      }
    }

    if (CONFIG && CONFIG.region) {
      var r = CONFIG.region;
      var elCode = document.getElementById('about-region-code');
      var elArea = document.getElementById('about-region-area');
      var elMotto = document.getElementById('about-region-motto');

      if (elCode) elCode.textContent = r.kodeKecamatan;
      if (elArea) elArea.textContent = r.kabupaten + ', ' + r.provinsi;
      if (elMotto) elMotto.textContent = r.mottoDaerah;
    }
  });
})(window);
