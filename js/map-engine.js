/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Interactive Map Engine (Leaflet + QGIS2WEB)
   Mengintegrasikan seluruh 9 layer GeoJSON asli QGIS2WEB terbaru:
   - 1 Batas Kecamatan (KecamatanAjibarang_6)
   - 4 Poligon Desa (Pancurendang, Ajibarang Wetan, Sawangan, Pancasan)
   - 4 Layer Point/Permukiman Desa (dirender efisien dengan Canvas)
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  document.addEventListener('DOMContentLoaded', function () {
    var GIS = WebGIS.GISData;
    var UI = WebGIS.UI;

    if (!GIS || typeof L === 'undefined') {
      if (UI) {
        UI.showToast({
          type: 'error',
          title: 'Gagal Memuat Peta',
          message: 'Komponen Leaflet atau data QGIS2WEB tidak ditemukan.'
        });
      }
      return;
    }

    var villages = GIS.getVillages();
    var pointLayersData = GIS.getPointLayers();
    var boundaryData = GIS.getBoundaryLayer();
    var extraLayersData = GIS.getExtraLayers ? GIS.getExtraLayers() : [];

    if (!villages.length) {
      if (UI) {
        UI.showToast({
          type: 'error',
          title: 'Data GeoJSON Kosong',
          message: 'File data desa dari QGIS2WEB belum termuat.'
        });
      }
      return;
    }

    /* ---------- State Peta ---------- */
    var polygonOpacity = 0.88;
    var labelsVisible = true;
    var selectedKey = null;
    var activeBasemapId = 'google_maps';
    var tileErrorToastShown = false;
    var layerEntriesByKey = {};
    var pointEntriesByKey = {};
    var extraEntriesByKey = {};
    var boundaryEntry = null;
    var searchHighlightIndex = -1;
    var currentSearchMatches = [];

    /* ---------- Inisialisasi Leaflet Map ---------- */
    var map = L.map('map', {
      zoomControl: false,
      maxZoom: 22,
      minZoom: 10
    });

    global.map = map;

    map.fitBounds(GIS.DEFAULT_BOUNDS);

    map.attributionControl.setPrefix(
      '<a href="https://github.com/qgis2web/qgis2web" target="_blank" rel="noopener">qgis2web</a> &middot; <a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a> &middot; <a href="https://qgis.org" target="_blank" rel="noopener">QGIS</a> &middot; Data GIS Kec. Ajibarang'
    );

    L.control.scale({
      metric: true,
      imperial: false,
      position: 'bottomleft'
    }).addTo(map);

    /* ---------- Basemap Layers ---------- */
    map.createPane('pane_Basemap_0');
    map.getPane('pane_Basemap_0').style.zIndex = 200;

    var basemapCatalog = [
      {
        id: 'google_maps',
        label: 'Google Maps',
        createLayer: function () {
          return L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
            pane: 'pane_Basemap_0',
            attribution: '&copy; Google Maps',
            minZoom: 1,
            maxZoom: 22
          });
        }
      },
      {
        id: 'google_hybrid',
        label: 'Google Satellite',
        createLayer: function () {
          return L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
            pane: 'pane_Basemap_0',
            attribution: '&copy; Google Satellite',
            minZoom: 1,
            maxZoom: 22
          });
        }
      },
      {
        id: 'osm',
        label: 'OpenStreetMap',
        createLayer: function () {
          return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            pane: 'pane_Basemap_0',
            attribution: '&copy; OpenStreetMap contributors',
            minZoom: 1,
            maxZoom: 19
          });
        }
      },
      {
        id: 'none',
        label: 'Kanvas Polos (Tanpa Basemap)',
        createLayer: function () {
          return null;
        }
      }
    ];

    var currentBasemapLayer = null;
    var tileErrorCount = 0;

    function switchBasemap(basemapId) {
      var chosen = null;
      for (var i = 0; i < basemapCatalog.length; i++) {
        if (basemapCatalog[i].id === basemapId) {
          chosen = basemapCatalog[i];
          break;
        }
      }
      if (!chosen) return;

      if (currentBasemapLayer && map.hasLayer(currentBasemapLayer)) {
        map.removeLayer(currentBasemapLayer);
      }

      activeBasemapId = chosen.id;
      tileErrorCount = 0;
      currentBasemapLayer = chosen.createLayer();

      if (currentBasemapLayer) {
        currentBasemapLayer.on('tileerror', function () {
          tileErrorCount += 1;
          if (tileErrorCount >= 4 && !tileErrorToastShown && UI) {
            tileErrorToastShown = true;
            UI.showToast({
              type: 'warning',
              title: 'Basemap Tidak Dapat Dimuat',
              message: 'Koneksi ke server peta latar terganggu. Layer wilayah desa dari data QGIS2WEB tetap aktif dan dapat digunakan.'
            });
          }
        });
        currentBasemapLayer.addTo(map);
      }
    }

    /* ---------- Style Helpers untuk Polygon Desa ---------- */
    function getDefaultFeatureStyle(village) {
      return {
        pane: village.paneName,
        opacity: 1,
        color: village.strokeColor,
        dashArray: '',
        lineCap: 'butt',
        lineJoin: 'miter',
        weight: 1.3,
        fill: true,
        fillOpacity: polygonOpacity,
        fillColor: village.fillColor,
        interactive: true
      };
    }

    function getHoverFeatureStyle(village) {
      return {
        pane: village.paneName,
        opacity: 1,
        color: '#145343',
        dashArray: '',
        weight: 2.4,
        fill: true,
        fillOpacity: 0.95,
        fillColor: 'rgba(255, 255, 0, 1.00)'
      };
    }

    function getSelectedFeatureStyle(village) {
      return {
        pane: village.paneName,
        opacity: 1,
        color: '#145343',
        dashArray: '',
        weight: 3.4,
        fill: true,
        fillOpacity: 0.92,
        fillColor: '#facc15'
      };
    }

    function buildPopupHtml(village) {
      var pendText = village.jmlPend !== null ? GIS.formatNumber(village.jmlPend) + ' jiwa' : 'Tidak tersedia';
      var luasKm2Text = GIS.formatKm2(village.luasKm2) + ' km&sup2;';
      var luasHaText = GIS.formatDecimal(village.luasHa, 2) + ' ha';

      return (
        '<div class="gis-popup-card">' +
          '<div class="gis-popup-header">' +
            '<span class="color-dot" style="background:' + GIS.escapeHtml(village.hexColor) + '; width: 14px; height: 14px;"></span>' +
            '<div>' +
              '<h3 class="gis-popup-title">' + GIS.escapeHtml(village.nama) + '</h3>' +
              '<div class="gis-popup-sub">Kec. ' + GIS.escapeHtml(village.kecamata) + ' &middot; Kode ' + GIS.escapeHtml(village.kodeKd) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="gis-popup-grid">' +
            '<div class="gis-popup-stat">' +
              '<div class="gis-popup-stat-label">Jumlah Penduduk</div>' +
              '<div class="gis-popup-stat-val tabular-nums">' + pendText + '</div>' +
            '</div>' +
            '<div class="gis-popup-stat">' +
              '<div class="gis-popup-stat-label">Luas Wilayah</div>' +
              '<div class="gis-popup-stat-val tabular-nums">' + luasKm2Text + ' <span style="font-weight:500;font-size:0.74rem;color:#6b8079;">(' + luasHaText + ')</span></div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="gis-popup-btn" data-popup-focus="' + GIS.escapeHtml(village.key) + '">Lihat Detail di Panel Informasi</button>' +
        '</div>'
      );
    }

    /* ---------- 1. Bangun 4 Layer Poligon Desa (SVG) ---------- */
    for (var i = villages.length - 1; i >= 0; i--) {
      (function (village) {
        map.createPane(village.paneName);
        map.getPane(village.paneName).style.zIndex = village.zIndex;
        map.getPane(village.paneName).style['mix-blend-mode'] = 'normal';

        var geoLayer = L.geoJson(village.geojson, {
          attribution: '',
          interactive: true,
          dataVar: 'json_' + village.key,
          layerName: village.layerName,
          pane: village.paneName,
          style: function () {
            return selectedKey === village.key
              ? getSelectedFeatureStyle(village)
              : getDefaultFeatureStyle(village);
          },
          onEachFeature: function (feature, subLayer) {
            subLayer.bindPopup(buildPopupHtml(village), {
              maxWidth: 340,
              autoPanPadding: [24, 24]
            });

            subLayer.on({
              mouseover: function () {
                if (selectedKey !== village.key) {
                  subLayer.setStyle(getHoverFeatureStyle(village));
                }
              },
              mouseout: function () {
                if (selectedKey !== village.key) {
                  subLayer.setStyle(getDefaultFeatureStyle(village));
                }
              },
              click: function () {
                selectVillage(village.key, { zoom: false, openPopup: false });
              }
            });

            var labelText = village.kelDesa || village.nama;
            if (labelText) {
              subLayer.bindTooltip(
                '<div class="' + GIS.escapeHtml(village.tooltipClass) + ' village-map-label">' +
                  GIS.escapeHtml(labelText) +
                '</div>',
                {
                  permanent: true,
                  direction: 'center',
                  className: village.tooltipClass
                }
              );
            }
          }
        });

        geoLayer.addTo(map);

        layerEntriesByKey[village.key] = {
          village: village,
          layer: geoLayer,
          visible: true
        };
      })(villages[i]);
    }

    function isMetaInScale(meta) {
      if (!meta) return true;
      var z = map.getZoom();
      var res = 156543.03392804097 / Math.pow(2, z);
      if (meta.maxResolution !== null && meta.maxResolution !== undefined && res >= meta.maxResolution) {
        return false;
      }
      if (meta.minResolution !== null && meta.minResolution !== undefined && res < meta.minResolution) {
        return false;
      }
      return true;
    }

    function formatScaleHint(meta) {
      if (!meta || !meta.minZoomHint) return '';
      if (meta.maxZoomHint && meta.maxZoomHint < 19) {
        return 'Z' + meta.minZoomHint + '-' + meta.maxZoomHint;
      }
      return 'Z' + meta.minZoomHint + '+';
    }

    function approximateScaleLabel() {
      var res = 156543.03392804097 / Math.pow(2, map.getZoom());
      var denom = Math.max(500, Math.round((res / 0.00028004466152261964) / 100) * 100);
      return '1:' + GIS.formatNumber(denom);
    }

    /* ---------- 2. Bangun 4 Layer Point / Permukiman Desa (Canvas + Skala Zoom QGIS) ---------- */
    for (var pIdx = pointLayersData.length - 1; pIdx >= 0; pIdx--) {
      (function (pt) {
        map.createPane(pt.paneName);
        map.getPane(pt.paneName).style.zIndex = pt.zIndex;
        map.getPane(pt.paneName).style['mix-blend-mode'] = 'normal';

        var canvasRenderer = L.canvas({ padding: 0.5, pane: pt.paneName });

        var pointGeoLayer = L.geoJson(pt.geojson, {
          renderer: canvasRenderer,
          interactive: false,
          pane: pt.paneName,
          style: {
            color: pt.strokeColor,
            weight: 0.75,
            opacity: 1,
            fill: true,
            fillColor: pt.fillColor,
            fillOpacity: 0.88
          }
        });

        pointEntriesByKey[pt.key] = {
          meta: pt,
          layer: pointGeoLayer,
          visible: true
        };
      })(pointLayersData[pIdx]);
    }

    /* ---------- 3. Bangun Layer Batas Kecamatan Ajibarang (Dashed Merah QGIS2WEB) ---------- */
    if (boundaryData && boundaryData.geojson) {
      map.createPane(boundaryData.paneName);
      map.getPane(boundaryData.paneName).style.zIndex = boundaryData.zIndex;
      map.getPane(boundaryData.paneName).style['mix-blend-mode'] = 'normal';

      var boundaryLayer = L.geoJson(boundaryData.geojson, {
        pane: boundaryData.paneName,
        interactive: false,
        style: {
          pane: boundaryData.paneName,
          color: boundaryData.strokeColor,
          weight: 1.8,
          opacity: 1,
          dashArray: '8, 3',
          fill: false
        }
      });

      boundaryLayer.addTo(map);
      boundaryEntry = {
        meta: boundaryData,
        layer: boundaryLayer,
        visible: true
      };
    }

    /* ---------- 4. Bangun 18 Layer Tambahan (Simbologi SVG Icon + Kategorik + Skala QGIS2WEB) ---------- */
    function resolveExtraIconUrl(ex, props) {
      if (ex.iconProp && ex.iconsByValue && props) {
        var val = props[ex.iconProp];
        if (val !== null && val !== undefined && ex.iconsByValue[String(val)]) {
          return ex.iconsByValue[String(val)];
        }
      }
      return ex.iconSrc || ex.legendImg || '';
    }

    function createPoiDivIcon(ex, props) {
      var iconUrl = resolveExtraIconUrl(ex, props);
      var bgStyle = ex.badgeBg ? 'background:' + ex.badgeBg + ';' : '';
      var borderStyle = ex.badgeBorder ? 'border-color:' + ex.badgeBorder + ';' : '';
      return L.divIcon({
        className: 'qgis-poi-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12],
        html:
          '<span class="qgis-poi-badge" style="' + bgStyle + borderStyle + '">' +
            '<img src="' + GIS.escapeHtml(iconUrl) + '" alt="">' +
          '</span>'
      });
    }

    function resolveExtraLineStyle(ex, feature) {
      var props = (feature && feature.properties) || {};
      var color = ex.strokeColor;
      var weight = ex.weight || 2;
      if (ex.styleProp && ex.stylesByValue) {
        var raw = props[ex.styleProp];
        var matched = raw !== null && raw !== undefined ? ex.stylesByValue[String(raw)] : null;
        if (matched) {
          color = matched.color || color;
          weight = matched.weight || weight;
        }
      }
      return {
        pane: ex.paneName,
        color: color,
        weight: weight,
        lineCap: 'square',
        lineJoin: 'bevel',
        opacity: 0.92
      };
    }

    function buildExtraFeaturePopupHtml(layerMeta, feature) {
      var props = (feature && feature.properties) || {};
      var title =
        props.NamaTempat ||
        props.NamaRumah ||
        props['Nama Jalan'] ||
        props.NamaJalan ||
        props.NamaSungai ||
        props.name ||
        layerMeta.displayLabel;
      var skipKeys = { fid: true, osm_id: true, version: true, timestamp: true };
      var rows = '';
      var keys = Object.keys(props);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (skipKeys[k]) continue;
        var val = props[k];
        if (val === null || val === undefined || String(val).trim() === '') continue;
        rows +=
          '<tr>' +
            '<td style="padding:3px 10px 3px 0; color:#64748b; font-size:0.78rem;">' + GIS.escapeHtml(k) + '</td>' +
            '<td style="padding:3px 0; font-weight:600; font-size:0.78rem; color:#0f172a;">' + GIS.escapeHtml(String(val)) + '</td>' +
          '</tr>';
      }
      return (
        '<div class="qgis-feature-popup">' +
          '<div style="font-size:0.7rem; font-weight:750; text-transform:uppercase; letter-spacing:0.04em; color:' + GIS.escapeHtml(layerMeta.hexColor) + '; margin-bottom:2px;">' +
            GIS.escapeHtml(layerMeta.displayLabel) +
          '</div>' +
          '<div style="font-size:0.94rem; font-weight:750; color:#0f172a; margin-bottom:6px; border-bottom:1px solid #e2e8f0; padding-bottom:5px;">' +
            GIS.escapeHtml(String(title)) +
          '</div>' +
          (rows ? '<table style="width:100%; border-collapse:collapse;">' + rows + '</table>' : '') +
        '</div>'
      );
    }

    for (var exIdx = 0; exIdx < extraLayersData.length; exIdx++) {
      (function (ex) {
        map.createPane(ex.paneName);
        map.getPane(ex.paneName).style.zIndex = ex.zIndex;
        map.getPane(ex.paneName).style['mix-blend-mode'] = 'normal';

        var extraGeoLayer;
        if (ex.category === 'poi') {
          extraGeoLayer = L.geoJson(ex.geojson, {
            pane: ex.paneName,
            pointToLayer: function (feature, latlng) {
              return L.marker(latlng, {
                pane: ex.paneName,
                icon: createPoiDivIcon(ex, feature.properties || {})
              });
            },
            onEachFeature: function (feature, subLayer) {
              subLayer.bindPopup(buildExtraFeaturePopupHtml(ex, feature), { maxWidth: 310 });
              var props = feature.properties || {};
              var lbl = ex.labelField && props[ex.labelField] ? String(props[ex.labelField]).trim() : '';
              if (lbl) {
                subLayer.bindTooltip(GIS.escapeHtml(lbl), {
                  permanent: true,
                  direction: 'right',
                  offset: [11, 0],
                  className: 'qgis-poi-tooltip'
                });
              }
            }
          });
        } else {
          extraGeoLayer = L.geoJson(ex.geojson, {
            pane: ex.paneName,
            style: function (feature) {
              return resolveExtraLineStyle(ex, feature);
            },
            onEachFeature: function (feature, subLayer) {
              subLayer.bindPopup(buildExtraFeaturePopupHtml(ex, feature), { maxWidth: 310 });
            }
          });
        }

        extraEntriesByKey[ex.key] = {
          meta: ex,
          layer: extraGeoLayer,
          visible: true
        };
      })(extraLayersData[exIdx]);
    }

    function syncScaleDependentLayers() {
      var pKey;
      for (pKey in pointEntriesByKey) {
        if (!Object.prototype.hasOwnProperty.call(pointEntriesByKey, pKey)) continue;
        var ptEntry = pointEntriesByKey[pKey];
        var ptInScale = isMetaInScale(ptEntry.meta);
        var shouldShowPt = ptEntry.visible && ptInScale;
        if (shouldShowPt) {
          if (!map.hasLayer(ptEntry.layer)) ptEntry.layer.addTo(map);
        } else {
          if (map.hasLayer(ptEntry.layer)) map.removeLayer(ptEntry.layer);
        }
        var ptCheck = document.querySelector('[data-point-row="' + pKey + '"]');
        if (ptCheck) ptCheck.classList.toggle('is-out-of-scale', !ptInScale);
        var ptLeg = document.querySelector('[data-legend-item="' + pKey + '"]');
        if (ptLeg) ptLeg.classList.toggle('is-out-of-scale', !ptInScale);
      }

      var eKey;
      for (eKey in extraEntriesByKey) {
        if (!Object.prototype.hasOwnProperty.call(extraEntriesByKey, eKey)) continue;
        var exEntry = extraEntriesByKey[eKey];
        var exInScale = isMetaInScale(exEntry.meta);
        var shouldShowEx = exEntry.visible && exInScale;
        if (shouldShowEx) {
          if (!map.hasLayer(exEntry.layer)) exEntry.layer.addTo(map);
        } else {
          if (map.hasLayer(exEntry.layer)) map.removeLayer(exEntry.layer);
        }
        var exCheck = document.querySelector('[data-extra-row="' + eKey + '"]');
        if (exCheck) exCheck.classList.toggle('is-out-of-scale', !exInScale);
        var exLeg = document.querySelector('[data-legend-item="' + eKey + '"]');
        if (exLeg) exLeg.classList.toggle('is-out-of-scale', !exInScale);
      }
    }

    /* Sinkronisasi Visibilitas Label Desa & Label POI */
    function refreshLabels() {
      for (var k = 0; k < villages.length; k++) {
        var entry = layerEntriesByKey[villages[k].key];
        if (!entry) continue;
        entry.layer.eachLayer(function (subLayer) {
          var tooltip = subLayer.getTooltip && subLayer.getTooltip();
          if (tooltip && tooltip._container) {
            tooltip._container.style.display = labelsVisible && entry.visible ? 'block' : 'none';
            tooltip._container.style.opacity = labelsVisible && entry.visible ? '1' : '0';
          }
        });
      }
      for (var exKey in extraEntriesByKey) {
        if (!Object.prototype.hasOwnProperty.call(extraEntriesByKey, exKey)) continue;
        var exEntry = extraEntriesByKey[exKey];
        if (exEntry.meta.category !== 'poi') continue;
        var showPoiLabels = labelsVisible && exEntry.visible && map.hasLayer(exEntry.layer);
        exEntry.layer.eachLayer(function (subLayer) {
          var tt = subLayer.getTooltip && subLayer.getTooltip();
          if (tt && tt._container) {
            tt._container.style.display = showPoiLabels ? 'block' : 'none';
            tt._container.style.opacity = showPoiLabels ? '1' : '0';
          }
        });
      }
    }

    syncScaleDependentLayers();
    map.on('zoomend', function () {
      syncScaleDependentLayers();
      refreshLabels();
    });
    map.on('layeradd layerremove', refreshLabels);
    refreshLabels();

    /* Aktifkan Basemap awal */
    switchBasemap(activeBasemapId);

    /* ---------- Panel Informasi Wilayah ---------- */
    var infoPanel = document.getElementById('info-panel');
    var infoPanelTitle = document.getElementById('info-panel-title');
    var infoPanelSubtitle = document.getElementById('info-panel-subtitle');
    var infoPanelDot = document.getElementById('info-panel-dot');
    var infoPanelBody = document.getElementById('info-panel-body');
    var btnPanelZoom = document.getElementById('btn-panel-zoom');
    var btnPanelClose = document.getElementById('btn-panel-close');
    var btnReopenInfo = document.getElementById('btn-reopen-info');
    var sheetDragHandle = document.getElementById('sheet-drag-handle');

    function isMobileViewport() {
      return window.innerWidth < 960;
    }

    function openInfoPanel() {
      if (!infoPanel) return;
      if (isMobileViewport()) {
        infoPanel.classList.add('is-sheet-open');
      } else {
        infoPanel.classList.remove('is-collapsed');
        if (btnReopenInfo) btnReopenInfo.classList.remove('is-visible');
        setTimeout(function () {
          map.invalidateSize();
        }, 50);
      }
    }

    function renderEmptyInfoPanel() {
      if (infoPanelTitle) infoPanelTitle.textContent = 'Informasi Wilayah';
      if (infoPanelSubtitle) infoPanelSubtitle.textContent = 'Kecamatan Ajibarang, Kabupaten Banyumas';
      if (infoPanelDot) infoPanelDot.style.display = 'none';
      if (btnPanelZoom) btnPanelZoom.style.display = 'none';

      var chipsHtml = '';
      var alphaList = GIS.getVillagesAlphabetical();
      for (var i = 0; i < alphaList.length; i++) {
        var v = alphaList[i];
        chipsHtml +=
          '<button type="button" class="quick-village-pill" data-quick-village="' + GIS.escapeHtml(v.key) + '">' +
            '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
            '<span>' + GIS.escapeHtml(v.kelDesa) + '</span>' +
          '</button>';
      }

      infoPanelBody.innerHTML =
        '<div class="info-empty-box">' +
          '<div class="info-empty-icon">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
          '</div>' +
          '<p class="info-empty-msg">Pilih salah satu wilayah desa pada peta untuk melihat informasi geografis.</p>' +
          '<div style="font-size:0.76rem; color:var(--color-text-muted); margin-bottom:10px;">Atau pilih cepat desa berikut:</div>' +
          '<div class="quick-village-pills">' + chipsHtml + '</div>' +
        '</div>';
    }

    function renderSelectedInfoPanel(village) {
      if (infoPanelTitle) infoPanelTitle.textContent = village.nama;
      if (infoPanelSubtitle) {
        infoPanelSubtitle.textContent =
          'Kec. ' + village.kecamata + ', Kab. ' + village.kabKota + ', ' + village.provinsi;
      }
      if (infoPanelDot) {
        infoPanelDot.style.display = 'inline-block';
        infoPanelDot.style.background = village.hexColor;
      }
      if (btnPanelZoom) btnPanelZoom.style.display = 'inline-flex';

      var pendDisplay = village.jmlPend !== null ? GIS.formatNumber(village.jmlPend) + ' jiwa' : 'Tidak tersedia';
      var luasAttrDisplay = village.luasWil !== null ? GIS.formatNumber(village.luasWil) : 'Tidak tersedia';
      var luasKm2Display = GIS.formatKm2(village.luasKm2) + ' km&sup2;';
      var luasHaDisplay = GIS.formatDecimal(village.luasHa, 2) + ' ha';

      infoPanelBody.innerHTML =
        '<div class="info-kpi-grid">' +
          '<div class="info-kpi-card">' +
            '<div class="info-kpi-label">Jumlah Penduduk</div>' +
            '<div class="info-kpi-value tabular-nums">' + pendDisplay + '</div>' +
            '<div class="info-kpi-sub">Atribut GIS: JmlPend</div>' +
          '</div>' +
          '<div class="info-kpi-card">' +
            '<div class="info-kpi-label">Luas Wilayah</div>' +
            '<div class="info-kpi-value tabular-nums">' + luasKm2Display + '</div>' +
            '<div class="info-kpi-sub tabular-nums">Atribut GIS: LuasWil (' + luasHaDisplay + ')</div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="info-section-label">Identitas Administrasi</div>' +
          '<table class="attr-table">' +
            '<tr><th>Nama Wilayah</th><td>' + GIS.escapeHtml(village.nama) + '</td></tr>' +
            '<tr><th>Desa / Kelurahan</th><td>' + GIS.escapeHtml(village.kelDesa) + ' (' + GIS.escapeHtml(village.jenisKd) + ')</td></tr>' +
            '<tr><th>Kode Desa (kode_kd)</th><td class="tabular-nums"><code>' + GIS.escapeHtml(village.kodeKd) + '</code></td></tr>' +
            '<tr><th>Kecamatan</th><td>' + GIS.escapeHtml(village.kecamata) + ' (<code>' + GIS.escapeHtml(village.kodeKec) + '</code>)</td></tr>' +
            '<tr><th>Kabupaten / Provinsi</th><td>' + GIS.escapeHtml(village.kabKota) + ', ' + GIS.escapeHtml(village.provinsi) + '</td></tr>' +
          '</table>' +
        '</div>' +

        '<div>' +
          '<div class="info-section-label">Atribut GIS Lengkap (QGIS2WEB)</div>' +
          '<table class="attr-table">' +
            '<tr><th>FID</th><td class="tabular-nums">' + GIS.escapeHtml(village.fid) + '</td></tr>' +
            '<tr><th>ori_name</th><td>' + GIS.escapeHtml(village.oriName) + '</td></tr>' +
            '<tr><th>kode_kk / kode_pro</th><td class="tabular-nums">' + GIS.escapeHtml(village.kodeKk) + ' / ' + GIS.escapeHtml(village.kodePro) + '</td></tr>' +
            '<tr><th>tipe_kd</th><td class="tabular-nums">' + GIS.escapeHtml(village.tipeKd) + '</td></tr>' +
            '<tr><th>LuasWil (Atribut)</th><td class="tabular-nums">' + luasAttrDisplay + '</td></tr>' +
            '<tr><th>JmlPend (Atribut)</th><td class="tabular-nums">' + (village.jmlPendRaw ? GIS.escapeHtml(village.jmlPendRaw) : '-') + '</td></tr>' +
            '<tr><th>Sistem Koordinat</th><td>' + GIS.escapeHtml(village.crsName) + '</td></tr>' +
            '<tr><th>Label Lengkap</th><td style="font-size:0.8rem;">' + GIS.escapeHtml(village.labelFull) + '</td></tr>' +
          '</table>' +
        '</div>' +

        '<div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:4px;">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-info-zoom-fit" style="flex:1 1 130px;">Zoom ke Wilayah</button>' +
          '<a class="btn btn-secondary btn-sm" href="desa.html" style="flex:1 1 130px;">Lihat Daftar Desa</a>' +
        '</div>';

      var zoomBtn = document.getElementById('btn-info-zoom-fit');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', function () {
          zoomToVillage(village.key);
        });
      }
    }

    function clearSelection() {
      if (selectedKey && layerEntriesByKey[selectedKey]) {
        var prev = layerEntriesByKey[selectedKey];
        prev.layer.eachLayer(function (subLayer) {
          subLayer.setStyle(getDefaultFeatureStyle(prev.village));
          subLayer.closePopup();
        });
      }
      selectedKey = null;
      renderEmptyInfoPanel();
      if (UI) UI.setQueryParam('desa', null);
    }

    function zoomToVillage(key) {
      var entry = layerEntriesByKey[key];
      if (!entry) return;

      if (!entry.visible) {
        setVillageLayerVisibility(key, true);
      }

      var bounds = entry.layer.getBounds();
      if (bounds && bounds.isValid()) {
        map.flyToBounds(bounds, {
          paddingTopLeft: [36, 68],
          paddingBottomRight: isMobileViewport() ? [36, 230] : [36, 36],
          maxZoom: 15,
          duration: 0.65
        });
      }
    }

    function selectVillage(key, options) {
      var opts = options || {};
      var entry = layerEntriesByKey[key];
      if (!entry) return;

      if (selectedKey && selectedKey !== key && layerEntriesByKey[selectedKey]) {
        var prev = layerEntriesByKey[selectedKey];
        prev.layer.eachLayer(function (subLayer) {
          subLayer.setStyle(getDefaultFeatureStyle(prev.village));
          subLayer.closePopup();
        });
      }

      if (!entry.visible) {
        setVillageLayerVisibility(key, true);
      }

      selectedKey = key;

      var shouldOpenPopup =
        typeof opts.openPopup === 'boolean' ? opts.openPopup : !isMobileViewport();

      entry.layer.eachLayer(function (subLayer) {
        subLayer.setStyle(getSelectedFeatureStyle(entry.village));
        if (subLayer.bringToFront) subLayer.bringToFront();
        if (shouldOpenPopup) {
          subLayer.openPopup();
        }
      });

      if (opts.zoom) {
        zoomToVillage(key);
      }

      renderSelectedInfoPanel(entry.village);
      openInfoPanel();

      if (UI) {
        UI.setQueryParam('desa', entry.village.kodeKd);
      }
    }

    document.addEventListener('click', function (e) {
      var quickBtn = e.target.closest('[data-quick-village]');
      if (quickBtn) {
        selectVillage(quickBtn.getAttribute('data-quick-village'), { zoom: true, openPopup: !isMobileViewport() });
        return;
      }
      var popupBtn = e.target.closest('[data-popup-focus]');
      if (popupBtn) {
        var k = popupBtn.getAttribute('data-popup-focus');
        selectVillage(k, { zoom: true, openPopup: false });
        openInfoPanel();
      }
    });

    if (btnPanelZoom) {
      btnPanelZoom.addEventListener('click', function () {
        if (selectedKey) zoomToVillage(selectedKey);
      });
    }

    if (btnPanelClose) {
      btnPanelClose.addEventListener('click', function () {
        if (isMobileViewport()) {
          if (infoPanel.classList.contains('is-sheet-open')) {
            infoPanel.classList.remove('is-sheet-open');
          } else {
            clearSelection();
          }
        } else {
          if (selectedKey) {
            clearSelection();
          } else {
            infoPanel.classList.add('is-collapsed');
            if (btnReopenInfo) btnReopenInfo.classList.add('is-visible');
            setTimeout(function () {
              map.invalidateSize();
            }, 50);
          }
        }
      });
    }

    if (btnReopenInfo) {
      btnReopenInfo.addEventListener('click', function () {
        openInfoPanel();
      });
    }

    if (sheetDragHandle) {
      sheetDragHandle.addEventListener('click', function () {
        infoPanel.classList.toggle('is-sheet-open');
      });
      sheetDragHandle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          infoPanel.classList.toggle('is-sheet-open');
        }
      });
    }

    renderEmptyInfoPanel();

    /* ---------- Layer Control, Basemap Switcher & Legenda ---------- */
    var basemapListEl = document.getElementById('basemap-radio-list');
    var layerToggleListEl = document.getElementById('layer-toggle-list');
    var pointLayerListEl = document.getElementById('point-layer-toggle-list');
    var extraLineListEl = document.getElementById('extra-line-toggle-list');
    var extraPoiListEl = document.getElementById('extra-poi-toggle-list');
    var boundaryLayerListEl = document.getElementById('boundary-layer-toggle-list');
    var legendListEl = document.getElementById('map-legend-list');
    var layersDrawer = document.getElementById('map-layers-drawer');
    var btnToggleLayers = document.getElementById('btn-toggle-layers');
    var btnCloseLayers = document.getElementById('btn-close-layers');
    var btnToggleAllLayers = document.getElementById('btn-toggle-all-layers');
    var btnToggleAllPoints = document.getElementById('btn-toggle-all-points');
    var btnToggleAllLines = document.getElementById('btn-toggle-all-lines');
    var btnToggleAllPois = document.getElementById('btn-toggle-all-pois');
    var labelsCheckbox = document.getElementById('toggle-village-labels');
    var opacitySlider = document.getElementById('polygon-opacity-slider');
    var opacityValueLabel = document.getElementById('opacity-value-label');

    function renderBasemapControls() {
      if (!basemapListEl) return;
      var html = '';
      for (var i = 0; i < basemapCatalog.length; i++) {
        var bm = basemapCatalog[i];
        html +=
          '<label class="basemap-radio-item">' +
            '<span>' + GIS.escapeHtml(bm.label) + '</span>' +
            '<input type="radio" name="basemap-choice" value="' + GIS.escapeHtml(bm.id) + '"' + (bm.id === activeBasemapId ? ' checked' : '') + '>' +
          '</label>';
      }
      basemapListEl.innerHTML = html;

      basemapListEl.addEventListener('change', function (e) {
        if (e.target && e.target.name === 'basemap-choice') {
          switchBasemap(e.target.value);
        }
      });
    }

    function renderLayerAndLegendControls() {
      /* 1. Batas Kecamatan */
      if (boundaryLayerListEl && boundaryEntry) {
        boundaryLayerListEl.innerHTML =
          '<label class="layer-check-item">' +
            '<span class="layer-check-left">' +
              '<input type="checkbox" id="toggle-boundary-layer"' + (boundaryEntry.visible ? ' checked' : '') + '>' +
              '<img class="legend-img-icon" src="' + GIS.escapeHtml(boundaryData.legendImg) + '" alt="">' +
              '<span>' + GIS.escapeHtml(boundaryData.displayLabel) + '</span>' +
            '</span>' +
            '<span style="font-size:0.74rem; color:var(--color-text-muted);" class="tabular-nums">' + GIS.escapeHtml(boundaryData.kodeKec) + '</span>' +
          '</label>';
      }

      /* 2. 4 Layer Poligon Desa */
      if (layerToggleListEl) {
        var layerHtml = '';
        for (var i = 0; i < villages.length; i++) {
          var v = villages[i];
          var entry = layerEntriesByKey[v.key];
          var isChecked = entry ? entry.visible : true;

          layerHtml +=
            '<label class="layer-check-item">' +
              '<span class="layer-check-left">' +
                '<input type="checkbox" data-layer-toggle="' + GIS.escapeHtml(v.key) + '"' + (isChecked ? ' checked' : '') + '>' +
                '<img class="legend-img-icon" src="' + GIS.escapeHtml(v.legendImg) + '" alt="">' +
                '<span>' + GIS.escapeHtml(v.nama) + '</span>' +
              '</span>' +
              '<span style="font-size:0.74rem; color:var(--color-text-muted);" class="tabular-nums">' + GIS.escapeHtml(v.kodeKd.split('.').pop()) + '</span>' +
            '</label>';
        }
        layerToggleListEl.innerHTML = layerHtml;
      }

      /* 3. 4 Layer Point Desa */
      if (pointLayerListEl) {
        var ptHtml = '';
        for (var p = 0; p < pointLayersData.length; p++) {
          var pt = pointLayersData[p];
          var ptEntry = pointEntriesByKey[pt.key];
          var ptChecked = ptEntry ? ptEntry.visible : true;
          var ptInScale = isMetaInScale(pt);
          var ptHint = formatScaleHint(pt);
          ptHtml +=
            '<label class="layer-check-item' + (ptInScale ? '' : ' is-out-of-scale') + '" data-point-row="' + GIS.escapeHtml(pt.key) + '">' +
              '<span class="layer-check-left">' +
                '<input type="checkbox" data-point-toggle="' + GIS.escapeHtml(pt.key) + '"' + (ptChecked ? ' checked' : '') + '>' +
                '<img class="legend-img-icon" src="' + GIS.escapeHtml(pt.legendImg) + '" alt="">' +
                '<span>' + GIS.escapeHtml(pt.displayLabel) + '</span>' +
              '</span>' +
              '<span style="display:flex; align-items:center; gap:5px;">' +
                (ptHint ? '<span class="layer-scale-badge" title="Muncul otomatis pada tingkat zoom ini">' + GIS.escapeHtml(ptHint) + '</span>' : '') +
                '<span style="font-size:0.74rem; color:var(--color-text-muted);" class="tabular-nums">' + GIS.formatNumber(pt.subPolygonCount) + '</span>' +
              '</span>' +
            '</label>';
        }
        pointLayerListEl.innerHTML = ptHtml;
      }

      /* 3b. Layer Jaringan Jalan & Sungai + Fasilitas/POI */
      if (extraLineListEl || extraPoiListEl) {
        var lineHtml = '';
        var poiHtml = '';
        for (var exi = 0; exi < extraLayersData.length; exi++) {
          var ex = extraLayersData[exi];
          var exEntry = extraEntriesByKey[ex.key];
          var exChecked = exEntry ? exEntry.visible : true;
          var exInScale = isMetaInScale(ex);
          var exHint = formatScaleHint(ex);
          var itemHtml =
            '<label class="layer-check-item' + (exInScale ? '' : ' is-out-of-scale') + '" data-extra-row="' + GIS.escapeHtml(ex.key) + '">' +
              '<span class="layer-check-left">' +
                '<input type="checkbox" data-extra-toggle="' + GIS.escapeHtml(ex.key) + '"' + (exChecked ? ' checked' : '') + '>' +
                '<img class="legend-img-icon" src="' + GIS.escapeHtml(ex.legendImg) + '" alt="">' +
                '<span>' + GIS.escapeHtml(ex.displayLabel) + '</span>' +
              '</span>' +
              '<span style="display:flex; align-items:center; gap:5px;">' +
                (exHint ? '<span class="layer-scale-badge" title="Muncul otomatis pada tingkat zoom ini">' + GIS.escapeHtml(exHint) + '</span>' : '') +
                '<span style="font-size:0.74rem; color:var(--color-text-muted);" class="tabular-nums">' + GIS.formatNumber(ex.featureCount) + '</span>' +
              '</span>' +
            '</label>';
          if (ex.category === 'line') lineHtml += itemHtml;
          else poiHtml += itemHtml;
        }
        if (extraLineListEl) extraLineListEl.innerHTML = lineHtml;
        if (extraPoiListEl) extraPoiListEl.innerHTML = poiHtml;
      }

      /* 4. Legenda Gabungan */
      if (legendListEl) {
        var legendHtml = '';
        if (boundaryEntry) {
          legendHtml +=
            '<div class="legend-item' + (boundaryEntry.visible ? '' : ' is-hidden-layer') + '" data-legend-item="' + GIS.escapeHtml(boundaryData.key) + '">' +
              '<span class="legend-item-left">' +
                '<span class="color-dot" style="background:transparent; border:2px dashed #ff0000;"></span>' +
                '<span>' + GIS.escapeHtml(boundaryData.displayLabel) + '</span>' +
              '</span>' +
              '<span style="font-size:0.74rem; color:var(--color-text-muted);">Batas Kec.</span>' +
            '</div>';
        }
        for (var j = 0; j < villages.length; j++) {
          var vg = villages[j];
          var ve = layerEntriesByKey[vg.key];
          legendHtml +=
            '<div class="legend-item' + (ve && !ve.visible ? ' is-hidden-layer' : '') + '" data-legend-item="' + GIS.escapeHtml(vg.key) + '">' +
              '<span class="legend-item-left">' +
                '<span class="color-dot" style="background:' + GIS.escapeHtml(vg.hexColor) + ';"></span>' +
                '<span>' + GIS.escapeHtml(vg.nama) + '</span>' +
              '</span>' +
              '<span style="font-size:0.74rem; color:var(--color-text-muted);">Poligon Desa</span>' +
            '</div>';
        }
        for (var k = 0; k < pointLayersData.length; k++) {
          var ptd = pointLayersData[k];
          var pte = pointEntriesByKey[ptd.key];
          var ptLegScale = isMetaInScale(ptd);
          legendHtml +=
            '<div class="legend-item' + (pte && !pte.visible ? ' is-hidden-layer' : '') + (ptLegScale ? '' : ' is-out-of-scale') + '" data-legend-item="' + GIS.escapeHtml(ptd.key) + '">' +
              '<span class="legend-item-left">' +
                '<img class="legend-img-icon" src="' + GIS.escapeHtml(ptd.legendImg) + '" alt="">' +
                '<span>' + GIS.escapeHtml(ptd.displayLabel) + '</span>' +
              '</span>' +
              '<span style="font-size:0.74rem; color:var(--color-text-muted);">' + GIS.escapeHtml(formatScaleHint(ptd) || 'Permukiman') + '</span>' +
            '</div>';
        }
        for (var m = 0; m < extraLayersData.length; m++) {
          var exd = extraLayersData[m];
          var exe = extraEntriesByKey[exd.key];
          var exLegScale = isMetaInScale(exd);
          var exLegHint = formatScaleHint(exd);
          legendHtml +=
            '<div class="legend-item' + (exe && !exe.visible ? ' is-hidden-layer' : '') + (exLegScale ? '' : ' is-out-of-scale') + '" data-legend-item="' + GIS.escapeHtml(exd.key) + '">' +
              '<span class="legend-item-left">' +
                '<img class="legend-img-icon" src="' + GIS.escapeHtml(exd.legendImg) + '" alt="">' +
                '<span>' + GIS.escapeHtml(exd.displayLabel) + '</span>' +
              '</span>' +
              '<span style="font-size:0.74rem; color:var(--color-text-muted);">' + GIS.escapeHtml(exLegHint || (exd.category === 'line' ? 'Garis' : 'Ikon')) + '</span>' +
            '</div>';
        }
        legendListEl.innerHTML = legendHtml;
      }
    }

    function setVillageLayerVisibility(key, visible) {
      var entry = layerEntriesByKey[key];
      if (!entry) return;
      entry.visible = visible;

      if (visible) {
        if (!map.hasLayer(entry.layer)) entry.layer.addTo(map);
      } else {
        if (map.hasLayer(entry.layer)) map.removeLayer(entry.layer);
        if (selectedKey === key) clearSelection();
      }

      var cb = layerToggleListEl ? layerToggleListEl.querySelector('[data-layer-toggle="' + key + '"]') : null;
      if (cb) cb.checked = visible;

      var leg = legendListEl ? legendListEl.querySelector('[data-legend-item="' + key + '"]') : null;
      if (leg) leg.classList.toggle('is-hidden-layer', !visible);

      refreshLabels();
    }

    function setPointLayerVisibility(key, visible) {
      var entry = pointEntriesByKey[key];
      if (!entry) return;
      entry.visible = visible;

      if (visible && isMetaInScale(entry.meta)) {
        if (!map.hasLayer(entry.layer)) entry.layer.addTo(map);
      } else {
        if (map.hasLayer(entry.layer)) map.removeLayer(entry.layer);
      }

      var cb = pointLayerListEl ? pointLayerListEl.querySelector('[data-point-toggle="' + key + '"]') : null;
      if (cb) cb.checked = visible;

      var leg = legendListEl ? legendListEl.querySelector('[data-legend-item="' + key + '"]') : null;
      if (leg) leg.classList.toggle('is-hidden-layer', !visible);
    }

    function setExtraLayerVisibility(key, visible) {
      var entry = extraEntriesByKey[key];
      if (!entry) return;
      entry.visible = visible;

      if (visible && isMetaInScale(entry.meta)) {
        if (!map.hasLayer(entry.layer)) entry.layer.addTo(map);
      } else {
        if (map.hasLayer(entry.layer)) map.removeLayer(entry.layer);
      }

      var container = entry.meta.category === 'line' ? extraLineListEl : extraPoiListEl;
      var cb = container ? container.querySelector('[data-extra-toggle="' + key + '"]') : null;
      if (cb) cb.checked = visible;

      var leg = legendListEl ? legendListEl.querySelector('[data-legend-item="' + key + '"]') : null;
      if (leg) leg.classList.toggle('is-hidden-layer', !visible);

      refreshLabels();
    }

    if (boundaryLayerListEl) {
      boundaryLayerListEl.addEventListener('change', function (e) {
        if (e.target && e.target.id === 'toggle-boundary-layer' && boundaryEntry) {
          boundaryEntry.visible = e.target.checked;
          if (boundaryEntry.visible) {
            if (!map.hasLayer(boundaryEntry.layer)) boundaryEntry.layer.addTo(map);
          } else {
            if (map.hasLayer(boundaryEntry.layer)) map.removeLayer(boundaryEntry.layer);
          }
          var leg = legendListEl ? legendListEl.querySelector('[data-legend-item="' + boundaryData.key + '"]') : null;
          if (leg) leg.classList.toggle('is-hidden-layer', !boundaryEntry.visible);
        }
      });
    }

    if (layerToggleListEl) {
      layerToggleListEl.addEventListener('change', function (e) {
        var key = e.target && e.target.getAttribute('data-layer-toggle');
        if (key) setVillageLayerVisibility(key, e.target.checked);
      });
    }

    if (pointLayerListEl) {
      pointLayerListEl.addEventListener('change', function (e) {
        var key = e.target && e.target.getAttribute('data-point-toggle');
        if (key) setPointLayerVisibility(key, e.target.checked);
      });
    }

    function bindExtraToggleContainer(containerEl) {
      if (!containerEl) return;
      containerEl.addEventListener('change', function (e) {
        var key = e.target && e.target.getAttribute('data-extra-toggle');
        if (key) setExtraLayerVisibility(key, e.target.checked);
      });
    }
    bindExtraToggleContainer(extraLineListEl);
    bindExtraToggleContainer(extraPoiListEl);

    function bindToggleAllExtra(btnEl, category) {
      if (!btnEl) return;
      btnEl.addEventListener('click', function () {
        var items = [];
        var anyHidden = false;
        for (var i = 0; i < extraLayersData.length; i++) {
          if (extraLayersData[i].category === category) {
            items.push(extraLayersData[i]);
            if (extraEntriesByKey[extraLayersData[i].key] && !extraEntriesByKey[extraLayersData[i].key].visible) {
              anyHidden = true;
            }
          }
        }
        var targetState = anyHidden;
        for (var j = 0; j < items.length; j++) {
          setExtraLayerVisibility(items[j].key, targetState);
        }
        btnEl.textContent = targetState ? 'Sembunyikan' : 'Semua';
      });
    }
    bindToggleAllExtra(btnToggleAllLines, 'line');
    bindToggleAllExtra(btnToggleAllPois, 'poi');

    if (btnToggleAllLayers) {
      btnToggleAllLayers.addEventListener('click', function () {
        var anyHidden = false;
        for (var i = 0; i < villages.length; i++) {
          if (!layerEntriesByKey[villages[i].key].visible) {
            anyHidden = true;
            break;
          }
        }
        var targetState = anyHidden;
        for (var j = 0; j < villages.length; j++) {
          setVillageLayerVisibility(villages[j].key, targetState);
        }
        btnToggleAllLayers.textContent = targetState ? 'Sembunyikan' : 'Semua';
      });
    }

    if (btnToggleAllPoints) {
      btnToggleAllPoints.addEventListener('click', function () {
        var anyHidden = false;
        for (var i = 0; i < pointLayersData.length; i++) {
          if (!pointEntriesByKey[pointLayersData[i].key].visible) {
            anyHidden = true;
            break;
          }
        }
        var targetState = anyHidden;
        for (var j = 0; j < pointLayersData.length; j++) {
          setPointLayerVisibility(pointLayersData[j].key, targetState);
        }
        btnToggleAllPoints.textContent = targetState ? 'Sembunyikan' : 'Semua Point';
      });
    }

    if (labelsCheckbox) {
      labelsCheckbox.addEventListener('change', function () {
        labelsVisible = labelsCheckbox.checked;
        refreshLabels();
      });
    }

    if (opacitySlider) {
      opacitySlider.addEventListener('input', function () {
        var pct = Number(opacitySlider.value);
        polygonOpacity = Math.max(0.2, Math.min(1, pct / 100));
        if (opacityValueLabel) opacityValueLabel.textContent = pct + '%';

        for (var i = 0; i < villages.length; i++) {
          var v = villages[i];
          var entry = layerEntriesByKey[v.key];
          if (entry) {
            entry.layer.eachLayer(function (subLayer) {
              if (selectedKey === v.key) {
                subLayer.setStyle(getSelectedFeatureStyle(v));
              } else {
                subLayer.setStyle(getDefaultFeatureStyle(v));
              }
            });
          }
        }
      });
    }

    function setLayersDrawerOpen(open) {
      if (!layersDrawer || !btnToggleLayers) return;
      layersDrawer.classList.toggle('is-open', open);
      btnToggleLayers.classList.toggle('is-active', open);
      btnToggleLayers.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (btnToggleLayers) {
      btnToggleLayers.addEventListener('click', function () {
        setLayersDrawerOpen(!layersDrawer.classList.contains('is-open'));
      });
    }

    if (btnCloseLayers) {
      btnCloseLayers.addEventListener('click', function () {
        setLayersDrawerOpen(false);
      });
    }

    renderBasemapControls();
    renderLayerAndLegendControls();

    /* ---------- Pencarian Desa ---------- */
    var searchInput = document.getElementById('village-search-input');
    var searchResults = document.getElementById('village-search-results');
    var searchClear = document.getElementById('village-search-clear');
    var searchContainer = document.getElementById('map-search-container');

    function renderSearchDropdown(queryText) {
      if (!searchResults) return;
      var q = (queryText || '').trim().toLowerCase();
      var alpha = GIS.getVillagesAlphabetical();

      currentSearchMatches = alpha.filter(function (v) {
        if (!q) return true;
        return (
          v.nama.toLowerCase().indexOf(q) !== -1 ||
          v.kelDesa.toLowerCase().indexOf(q) !== -1 ||
          v.kodeKd.toLowerCase().indexOf(q) !== -1
        );
      });

      searchHighlightIndex = -1;

      if (!currentSearchMatches.length) {
        searchResults.innerHTML =
          '<div class="search-empty">' +
            'Desa "<strong>' + GIS.escapeHtml(queryText) + '</strong>" tidak ditemukan pada data peta Kecamatan Ajibarang.' +
          '</div>';
        searchResults.classList.add('is-open');
        return;
      }

      var html = '';
      for (var i = 0; i < currentSearchMatches.length; i++) {
        var v = currentSearchMatches[i];
        var pendTxt = v.jmlPend !== null ? GIS.formatNumber(v.jmlPend) + ' jiwa' : '-';
        html +=
          '<button type="button" class="search-result-item" role="option" data-search-pick="' + GIS.escapeHtml(v.key) + '">' +
            '<span class="search-result-left">' +
              '<span class="color-dot" style="background:' + GIS.escapeHtml(v.hexColor) + ';"></span>' +
              '<span>' +
                '<div class="search-result-name">' + GIS.escapeHtml(v.nama) + '</div>' +
                '<div class="search-result-sub">Kode ' + GIS.escapeHtml(v.kodeKd) + ' &middot; ' + pendTxt + '</div>' +
              '</span>' +
            '</span>' +
            '<span style="font-size:0.78rem; font-weight:650; color:var(--color-primary);">Zoom &rarr;</span>' +
          '</button>';
      }
      searchResults.innerHTML = html;
      searchResults.classList.add('is-open');
    }

    function pickSearchVillage(key) {
      var v = GIS.findVillage(key);
      if (!v) return;
      if (searchInput) searchInput.value = v.nama;
      if (searchClear) searchClear.classList.add('is-visible');
      if (searchResults) searchResults.classList.remove('is-open');
      selectVillage(v.key, { zoom: true, openPopup: !isMobileViewport() });
    }

    if (searchInput) {
      searchInput.addEventListener('focus', function () {
        renderSearchDropdown(searchInput.value);
      });

      searchInput.addEventListener('input', function () {
        if (searchClear) {
          searchClear.classList.toggle('is-visible', searchInput.value.length > 0);
        }
        renderSearchDropdown(searchInput.value);
      });

      searchInput.addEventListener('keydown', function (e) {
        if (!searchResults.classList.contains('is-open')) return;
        var items = searchResults.querySelectorAll('.search-result-item');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          searchHighlightIndex = (searchHighlightIndex + 1) % items.length;
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          searchHighlightIndex = searchHighlightIndex <= 0 ? items.length - 1 : searchHighlightIndex - 1;
        } else if (e.key === 'Enter') {
          e.preventDefault();
          var targetIdx = searchHighlightIndex >= 0 ? searchHighlightIndex : 0;
          var key = items[targetIdx].getAttribute('data-search-pick');
          if (key) pickSearchVillage(key);
          return;
        } else if (e.key === 'Escape') {
          searchResults.classList.remove('is-open');
          return;
        } else {
          return;
        }

        for (var idx = 0; idx < items.length; idx++) {
          items[idx].classList.toggle('is-highlighted', idx === searchHighlightIndex);
        }
      });
    }

    if (searchResults) {
      searchResults.addEventListener('click', function (e) {
        var item = e.target.closest('[data-search-pick]');
        if (item) {
          pickSearchVillage(item.getAttribute('data-search-pick'));
        }
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        searchClear.classList.remove('is-visible');
        renderSearchDropdown('');
      });
    }

    document.addEventListener('click', function (e) {
      if (searchContainer && !searchContainer.contains(e.target) && searchResults) {
        searchResults.classList.remove('is-open');
      }
    });

    /* ---------- Kontrol Zoom, Reset Peta, Fullscreen & Koordinat ---------- */
    var btnZoomIn = document.getElementById('btn-zoom-in');
    var btnZoomOut = document.getElementById('btn-zoom-out');
    var btnResetMap = document.getElementById('btn-reset-map');
    var btnFullscreen = document.getElementById('btn-fullscreen-map');
    var mapWorkspace = document.getElementById('map-workspace');
    var coordsChip = document.getElementById('map-coords-chip');

    if (btnZoomIn) {
      btnZoomIn.addEventListener('click', function () {
        map.zoomIn();
      });
    }

    if (btnZoomOut) {
      btnZoomOut.addEventListener('click', function () {
        map.zoomOut();
      });
    }

    if (btnResetMap) {
      btnResetMap.addEventListener('click', function () {
        clearSelection();
        map.flyToBounds(GIS.DEFAULT_BOUNDS, { padding: [24, 24], duration: 0.6 });
        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.classList.remove('is-visible');
      });
    }

    if (btnFullscreen && mapWorkspace) {
      btnFullscreen.addEventListener('click', function () {
        var docEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (!docEl) {
          if (mapWorkspace.requestFullscreen) {
            mapWorkspace.requestFullscreen().catch(function () {
              mapWorkspace.classList.toggle('is-pseudo-fullscreen');
              map.invalidateSize();
            });
          } else {
            mapWorkspace.classList.toggle('is-pseudo-fullscreen');
            map.invalidateSize();
          }
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      });

      document.addEventListener('fullscreenchange', function () {
        btnFullscreen.classList.toggle('is-active', Boolean(document.fullscreenElement));
        setTimeout(function () {
          map.invalidateSize();
        }, 120);
      });
    }

    if (coordsChip) {
      var lastCoordsLatLng = map.getCenter();
      function updateCoordsChip(latlng) {
        var ll = latlng || lastCoordsLatLng || map.getCenter();
        coordsChip.textContent =
          'Lat: ' + ll.lat.toFixed(5) + ' | Lng: ' + ll.lng.toFixed(5) +
          ' · Zoom ' + map.getZoom() + ' (' + approximateScaleLabel() + ') · CRS84';
      }
      map.on('mousemove', function (e) {
        lastCoordsLatLng = e.latlng;
        updateCoordsChip(e.latlng);
      });
      map.on('zoomend moveend', function () {
        updateCoordsChip(lastCoordsLatLng);
      });
      updateCoordsChip(map.getCenter());
    }

    window.addEventListener('resize', function () {
      map.invalidateSize();
    });

    /* ---------- Deep Link dari Daftar Desa / Beranda (?desa=...) ---------- */
    var requestedDesa = UI ? UI.getQueryParam('desa') : null;
    if (requestedDesa) {
      var matchedVillage = GIS.findVillage(requestedDesa);
      if (matchedVillage) {
        setTimeout(function () {
          selectVillage(matchedVillage.key, { zoom: true, openPopup: !isMobileViewport() });
          if (searchInput) searchInput.value = matchedVillage.nama;
          if (searchClear) searchClear.classList.add('is-visible');
        }, 180);
      } else if (UI) {
        UI.showToast({
          type: 'warning',
          title: 'Wilayah Tidak Ditemukan',
          message: 'Parameter desa "' + requestedDesa + '" tidak tersedia dalam data QGIS2WEB.'
        });
      }
    }

    /* Sembunyikan loading indicator setelah peta siap */
    var loadingOverlay = document.getElementById('map-loading-overlay');
    if (loadingOverlay) {
      setTimeout(function () {
        loadingOverlay.classList.add('is-hidden');
      }, 220);
    }
  });
})(window);
