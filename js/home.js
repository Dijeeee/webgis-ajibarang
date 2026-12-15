/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Script Halaman Beranda
   Menghitung statistik wilayah langsung dari data GIS asli, merender visual
   vektor geografis hero (batas kecamatan + desa), preview peta Leaflet, serta
   kartu informasi desa.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  function renderHeroSvgMap(villages, boundary) {
    var svg = document.getElementById('hero-geo-svg');
    var legendWrap = document.getElementById('hero-visual-legend');
    var hoverLabel = document.getElementById('hero-hover-name');
    if (!svg || !villages.length) return;

    var GIS = WebGIS.GISData;
    var defaultLabel = villages.length + ' Desa + Batas Kec.';
    if (hoverLabel) hoverLabel.textContent = defaultLabel;

    /* Hitung bounding box gabungan batas kecamatan & seluruh desa dari GeoJSON asli */
    var minLng = Infinity;
    var maxLng = -Infinity;
    var minLat = Infinity;
    var maxLat = -Infinity;

    function expandBounds(b) {
      if (!b) return;
      if (b[0][0] < minLat) minLat = b[0][0];
      if (b[1][0] > maxLat) maxLat = b[1][0];
      if (b[0][1] < minLng) minLng = b[0][1];
      if (b[1][1] > maxLng) maxLng = b[1][1];
    }

    if (boundary && boundary.bounds) expandBounds(boundary.bounds);
    for (var i = 0; i < villages.length; i++) {
      expandBounds(villages[i].bounds);
    }

    var width = 420;
    var height = 240;
    var pad = 16;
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

    /* Gambar batas luar Kecamatan Ajibarang terlebih dahulu */
    if (boundary && boundary.feature) {
      var boundaryPath = geomToPath(boundary.feature.geometry);
      pathsHtml +=
        '<path d="' + boundaryPath + '" ' +
          'fill="rgba(20, 83, 67, 0.06)" ' +
          'stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3">' +
          '<title>' + GIS.escapeHtml(boundary.nama) + ' (' + GIS.formatDecimal(boundary.areaKm2, 2) + ' km²)</title>' +
        '</path>';
    }

    var legendHtml = '';
    for (var j = 0; j < villages.length; j++) {
      var v = villages[j];
      var d = geomToPath(v.feature.geometry);
      pathsHtml +=
        '<path class="hero-geo-poly" d="' + d + '" ' +
          'fill="' + GIS.escapeHtml(v.hexColor) + '" fill-opacity="0.90" ' +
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
      if (hoverLabel) hoverLabel.textContent = defaultLabel;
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
    var elDesaSub = document.getElementById('stat-desa-sub');
    var elLuas = document.getElementById('stat-luas-wilayah');
    var elLuasSub = document.getElementById('stat-luas-sub');
    var elPend = document.getElementById('stat-total-penduduk');
    var elPendSub = document.getElementById('stat-pend-sub');

    if (elKec) elKec.textContent = GIS.formatNumber(stats.totalKecamatan);
    if (elDesa) elDesa.textContent = GIS.formatNumber(stats.totalDesa) + ' Desa';
    if (elDesaSub) {
      elDesaSub.textContent =
        stats.totalDesa + ' poligon desa & ' + stats.totalPointLayers + ' layer point (' + GIS.formatNumber(stats.totalPointPolygons) + ' objek)';
    }
    if (elLuas) {
      elLuas.textContent = GIS.formatKm2(stats.totalLuasKm2) + ' km²';
    }
    if (elLuasSub) {
      elLuasSub.textContent =
        'Atribut GIS: LuasWil (' +
        GIS.formatDecimal(stats.totalLuasHa, 2) +
        ' ha) · Batas Kec.: ' +
        GIS.formatDecimal(stats.kecamatanAreaKm2, 2) + ' km²';
    }
    if (elPend) {
      elPend.textContent =
        stats.totalPenduduk !== null
          ? GIS.formatNumber(stats.totalPenduduk) + ' Jiwa'
          : 'Data belum tersedia';
    }
    if (elPendSub) {
      elPendSub.innerHTML = 'Akumulasi atribut <code>JmlPend</code> dari ' + stats.totalDesa + ' desa GIS';
    }
  }

  function renderPreviewMap(villages, boundary, pointLayers) {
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

    /* Tampilkan 4 Poligon Desa */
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
            var luasKm2Txt = GIS.formatKm2(v.luasKm2) + ' km²';
            var luasHaTxt = GIS.formatDecimal(v.luasHa, 2) + ' ha';
            subLayer.bindTooltip(
              '<strong>' + GIS.escapeHtml(v.nama) + '</strong><br>' +
              'Penduduk: ' + pend + ' &middot; ' + luasKm2Txt + ' (' + luasHaTxt + ')',
              { sticky: true }
            );
            subLayer.on({
              mouseover: function () {
                subLayer.setStyle({
                  weight: 2.5,
                  color: '#145343',
                  fillColor: 'rgba(255, 255, 0, 1.00)',
                  fillOpacity: 0.95
                });
              },
              mouseout: function () {
                subLayer.setStyle({
                  weight: 1.2,
                  color: v.strokeColor,
                  fillColor: v.fillColor,
                  fillOpacity: 0.86
                });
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

    /* Tampilkan 4 Layer Point / Permukiman menggunakan Canvas renderer agar ringan */
    if (pointLayers && pointLayers.length) {
      var previewCanvas = L.canvas({ padding: 0.5 });
      for (var p = 0; p < pointLayers.length; p++) {
        (function (pt) {
          L.geoJson(pt.geojson, {
            renderer: previewCanvas,
            interactive: false,
            style: {
              color: pt.strokeColor,
              weight: 0.6,
              fillColor: pt.fillColor,
              fillOpacity: 0.85
            }
          }).addTo(previewMap);
        })(pointLayers[p]);
      }
    }

    /* Tampilkan Batas Luar Kecamatan Ajibarang (garis putus-putus merah) */
    if (boundary && boundary.geojson) {
      L.geoJson(boundary.geojson, {
        interactive: false,
        style: {
          color: boundary.strokeColor,
          weight: 2.2,
          dashArray: '6, 4',
          fill: false
        }
      }).addTo(previewMap);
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
      var luasKm2Txt = GIS.formatKm2(v.luasKm2) + ' km²';
      var luasHaTxt = GIS.formatDecimal(v.luasHa, 2) + ' ha';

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
              '<div class="village-metric-label">Luas Wilayah</div>' +
              '<div class="village-metric-value tabular-nums">' + luasKm2Txt + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="village-card-footer">' +
            '<span style="font-size:0.78rem; color:var(--color-text-muted);" class="tabular-nums">Atribut GIS: LuasWil (' + luasHaTxt + ')</span>' +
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
    var boundary = GIS.getBoundaryLayer();
    var pointLayers = GIS.getPointLayers();
    var stats = GIS.getSummaryStats();

    renderHeroSvgMap(villages, boundary);
    renderStatistics(stats);
    renderPreviewMap(villages, boundary, pointLayers);
    renderVillageCards(villages);
  });
})(window);
