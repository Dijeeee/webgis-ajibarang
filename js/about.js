/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Script Halaman Tentang
   Menampilkan ringkasan audit data QGIS2WEB asli & identitas wilayah.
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

      var elLayerCount = document.getElementById('about-layer-count');
      var elCrs = document.getElementById('about-crs');
      var elAttrCount = document.getElementById('about-attr-count');
      var elLayerList = document.getElementById('about-layer-list');

      if (elLayerCount) {
        elLayerCount.textContent = stats.totalDesa + ' Layer Poligon Desa (+ 1 Basemap Google Maps)';
      }
      if (elCrs) {
        elCrs.textContent = stats.crs + ' (WGS 84 Geographic)';
      }
      if (elAttrCount) {
        elAttrCount.textContent = stats.attributeCount + ' atribut per fitur (fid, kode_kd, kel_desa, JmlPend, LuasWil, dll.)';
      }
      if (elLayerList) {
        var badges = '';
        for (var i = 0; i < villages.length; i++) {
          var v = villages[i];
          badges +=
            '<span class="tech-chip">' +
              '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
              '<span>' + GIS.escapeHtml(v.nama) + '</span>' +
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
