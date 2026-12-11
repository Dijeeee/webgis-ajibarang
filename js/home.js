/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Script Halaman Beranda
   Menghitung statistik wilayah langsung dari data GIS asli, merender visual
   vektor geografis hero, preview peta Leaflet, serta kartu informasi desa.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  function renderHeroSvgMap(villages) {
    var svg = document.getElementById('hero-geo-svg');
    var legendWrap = document.getElementById('hero-visual-legend');
    var hoverLabel = document.getElementById('hero-hover-name');
    if (!svg || !villages.length) return;

    var GIS = WebGIS.GISData;

    /* Hitung bounding box gabungan seluruh desa dari GeoJSON asli */
    var minLng = Infinity;
    var maxLng = -Infinity;
    var minLat = Infinity;
    var maxLat = -Infinity;

    for (var i = 0; i < villages.length; i++) {
      var b = villages[i].bounds;
      if (!b) continue;
      if (b[0][0] < minLat) minLat = b[0][0];
      if (b[1][0] > maxLat) maxLat = b[1][0];
      if (b[0][1] < minLng) minLng = b[0][1];
      if (b[1][1] > maxLng) maxLng = b[1][1];
    }

    var width = 420;
    var height = 240;
    var pad = 18;
    var spanLng = maxLng - minLng || 0.01;
    var spanLat = maxLat - minLat || 0.01;
    var scale = Math.min((width - pad * 2) / spanLng, (height - pad * 2) / spanLat);
    var offsetX = (width - spanLng * scale) / 2;
    var offsetY = (height - spanLat * scale) / 2;

    function project(coord) {
      var x = offsetX + (coord[0] - minLng) * scale;
      var y = height - (offsetY + (coord[1] - minLat) * scale);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }

    function geomToPath(geometry) {
      var polys =
        geometry.type === 'MultiPolygon'
          ? geometry.coordinates
          : geometry.type === 'Polygon'
            ? [geometry.coordinates]
            : [];
      var d = '';
      for (var p = 0; p < polys.length; p++) {
        var rings = polys[p];
        for (var r = 0; r < rings.length; r++) {
          var ring = rings[r];
          for (var k = 0; k < ring.length; k++) {
            d += (k === 0 ? 'M' : 'L') + project(ring[k]);
          }
          d += 'Z ';
        }
      }
      return d.trim();
    }

    var pathsHtml = '';
    var legendHtml = '';

    for (var j = 0; j < villages.length; j++) {
      var v = villages[j];
      var d = geomToPath(v.feature.geometry);
      pathsHtml +=
        '<path class="hero-geo-poly" d="' + d + '" ' +
          'fill="' + GIS.escapeHtml(v.hexColor) + '" fill-opacity="0.88" ' +
          'stroke="#162621" stroke-width="1.2" ' +
          'data-hero-village="' + GIS.escapeHtml(v.key) + '" ' +
          'data-hero-name="' + GIS.escapeHtml(v.nama) + '" ' +
          'data-hero-kode="' + GIS.escapeHtml(v.kodeKd) + '">' +
          '<title>' + GIS.escapeHtml(v.nama) + ' (' + GIS.formatDecimal(v.areaKm2, 2) + ' km²)</title>' +
        '</path>';

      legendHtml +=
        '<a class="hero-legend-pill" href="peta.html?desa=' + encodeURIComponent(v.kodeKd) + '">' +
          '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
          '<span>' + GIS.escapeHtml(v.kelDesa) + '</span>' +
        '</a>';
    }

    svg.innerHTML = pathsHtml;
    if (legendWrap) legendWrap.innerHTML = legendHtml;

    svg.addEventListener('mouseover', function (e) {
      var poly = e.target.closest('[data-hero-name]');
      if (poly && hoverLabel) {
        hoverLabel.textContent = poly.getAttribute('data-hero-name');
      }
    });

    svg.addEventListener('mouseleave', function () {
      if (hoverLabel) hoverLabel.textContent = '5 Desa Terpetakan';
    });

    svg.addEventListener('click', function (e) {
      var poly = e.target.closest('[data-hero-kode]');
      if (poly) {
        window.location.href = 'peta.html?desa=' + encodeURIComponent(poly.getAttribute('data-hero-kode'));
      }
    });
  }

  function renderStatistics(stats) {
    var GIS = WebGIS.GISData;
    var elKec = document.getElementById('stat-total-kecamatan');
    var elDesa = document.getElementById('stat-total-desa');
    var elLuas = document.getElementById('stat-luas-wilayah');
    var elLuasSub = document.getElementById('stat-luas-sub');
    var elPend = document.getElementById('stat-total-penduduk');

    if (elKec) elKec.textContent = GIS.formatNumber(stats.totalKecamatan);
    if (elDesa) elDesa.textContent = GIS.formatNumber(stats.totalDesa) + ' Desa';
    if (elLuas) elLuas.textContent = GIS.formatDecimal(stats.totalAreaKm2, 2) + ' km²';
    if (elLuasSub) {
      elLuasSub.textContent =
        GIS.formatDecimal(stats.totalAreaHa, 1) +
        ' ha · Atribut LuasWil GIS: ' +
        (stats.totalLuasWilAttr !== null ? GIS.formatNumber(stats.totalLuasWilAttr) : '-');
    }
    if (elPend) {
      elPend.textContent =
        stats.totalPenduduk !== null
          ? GIS.formatNumber(stats.totalPenduduk) + ' Jiwa'
          : 'Data belum tersedia';
    }
  }

  function renderPreviewMap(villages) {
    var container = document.getElementById('preview-map');
    if (!container || typeof L === 'undefined') return;

    var GIS = WebGIS.GISData;
    var previewMap = L.map('preview-map', {
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: true
    }).fitBounds(GIS.DEFAULT_BOUNDS);

    previewMap.attributionControl.setPrefix('qgis2web &middot; Leaflet');

    L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Maps',
      maxZoom: 20
    }).addTo(previewMap);

    for (var i = villages.length - 1; i >= 0; i--) {
      (function (v) {
        var layer = L.geoJson(v.geojson, {
          style: {
            color: v.strokeColor,
            weight: 1.2,
            fillColor: v.fillColor,
            fillOpacity: 0.86
          },
          onEachFeature: function (feature, subLayer) {
            var pend = v.jmlPend !== null ? GIS.formatNumber(v.jmlPend) + ' jiwa' : '-';
            subLayer.bindTooltip(
              '<strong>' + GIS.escapeHtml(v.nama) + '</strong><br>' +
              'Penduduk: ' + pend + ' &middot; ' + GIS.formatDecimal(v.areaKm2, 2) + ' km²',
              { sticky: true }
            );
            subLayer.on({
              mouseover: function () {
                subLayer.setStyle({ weight: 2.5, color: '#145343', fillOpacity: 0.95 });
              },
              mouseout: function () {
                subLayer.setStyle({ weight: 1.2, color: v.strokeColor, fillOpacity: 0.86 });
              },
              click: function () {
                window.location.href = 'peta.html?desa=' + encodeURIComponent(v.kodeKd);
              }
            });
          }
        });
        layer.addTo(previewMap);
      })(villages[i]);
    }
  }

  function renderVillageCards(villages) {
    var grid = document.getElementById('home-villages-grid');
    if (!grid) return;

    var GIS = WebGIS.GISData;
    var alpha = villages.slice().sort(function (a, b) {
      return a.kelDesa.localeCompare(b.kelDesa, 'id');
    });

    var html = '';
    for (var i = 0; i < alpha.length; i++) {
      var v = alpha[i];
      var pendTxt = v.jmlPend !== null ? GIS.formatNumber(v.jmlPend) + ' jiwa' : '-';
      var areaTxt = GIS.formatDecimal(v.areaKm2, 2) + ' km²';
      var luasAttrTxt = v.luasWil !== null ? GIS.formatNumber(v.luasWil) : '-';

      html +=
        '<article class="card card--interactive village-card">' +
          '<div class="village-card-header">' +
            '<div class="village-card-title-group">' +
              '<span class="village-swatch" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
              '<div>' +
                '<h3 class="village-card-name">' + GIS.escapeHtml(v.nama) + '</h3>' +
                '<div class="village-card-code">Kode: ' + GIS.escapeHtml(v.kodeKd) + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="badge badge-primary">' + GIS.escapeHtml(v.jenisKd) + '</span>' +
          '</div>' +
          '<div class="village-metrics">' +
            '<div>' +
              '<div class="village-metric-label">Jumlah Penduduk</div>' +
              '<div class="village-metric-value tabular-nums">' + pendTxt + '</div>' +
            '</div>' +
            '<div>' +
              '<div class="village-metric-label">Luas Poligon</div>' +
              '<div class="village-metric-value tabular-nums">' + areaTxt + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="village-card-footer">' +
            '<span style="font-size:0.78rem; color:var(--color-text-muted);" class="tabular-nums">Atribut LuasWil: ' + luasAttrTxt + '</span>' +
            '<a class="btn btn-primary btn-sm" href="peta.html?desa=' + encodeURIComponent(v.kodeKd) + '">Lihat di Peta &rarr;</a>' +
          '</div>' +
        '</article>';
    }

    grid.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var GIS = WebGIS.GISData;
    if (!GIS) return;

    var villages = GIS.getVillages();
    var stats = GIS.getSummaryStats();

    renderHeroSvgMap(villages);
    renderStatistics(stats);
    renderPreviewMap(villages);
    renderVillageCards(villages);
  });
})(window);
