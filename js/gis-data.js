/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Modul Data GIS Asli (QGIS2WEB Adapter)
   Membaca langsung file ekspor QGIS2WEB terbaru (layers/*.js & layers_manifest.js)
   tanpa mengubah struktur geometri maupun atribut asli.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  /* Batas awal peta sesuai cakupan Kecamatan Ajibarang & 4 desa pada ekspor terbaru */
  var DEFAULT_BOUNDS = [
    [-7.4655, 109.006],
    [-7.383, 109.129]
  ];

  /* Layer Batas Kecamatan (dashed merah dari styles/KecamatanAjibarang_5_style.js) */
  var BOUNDARY_LAYER_DEFINITION = {
    key: 'KecamatanAjibarang_5',
    globalVar: 'json_KecamatanAjibarang_5',
    layerName: 'layer_KecamatanAjibarang_5',
    paneName: 'pane_KecamatanAjibarang_5',
    zIndex: 420,
    displayLabel: 'Batas Kecamatan Ajibarang',
    legendImg: 'qgis2web/styles/legend/KecamatanAjibarang_5.png',
    strokeColor: 'rgba(255,0,0,1.0)',
    hexColor: '#ff0000'
  };

  /* 4 Layer Poligon Desa sesuai urutan & simbologi persis ekspor QGIS2WEB terbaru */
  var LAYER_DEFINITIONS = [
    {
      key: 'DesaAjibarangWetan_4',
      globalVar: 'json_DesaAjibarangWetan_4',
      layerName: 'layer_DesaAjibarangWetan_4',
      paneName: 'pane_DesaAjibarangWetan_4',
      zIndex: 404,
      tooltipClass: 'css_DesaAjibarangWetan_4',
      displayLabel: 'Desa Ajibarang Wetan',
      legendImg: 'qgis2web/styles/legend/DesaAjibarangWetan_4.png',
      fillColor: 'rgba(183,72,75,1.0)',
      hexColor: '#b7484b',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaPancasan_3',
      globalVar: 'json_DesaPancasan_3',
      layerName: 'layer_DesaPancasan_3',
      paneName: 'pane_DesaPancasan_3',
      zIndex: 403,
      tooltipClass: 'css_DesaPancasan_3',
      displayLabel: 'Desa Pancasan',
      legendImg: 'qgis2web/styles/legend/DesaPancasan_3.png',
      fillColor: 'rgba(243,166,178,1.0)',
      hexColor: '#f3a6b2',
      strokeColor: 'rgba(0,0,0,1.0)'
    },
    {
      key: 'DesaPancurendang_2',
      globalVar: 'json_DesaPancurendang_2',
      layerName: 'layer_DesaPancurendang_2',
      paneName: 'pane_DesaPancurendang_2',
      zIndex: 402,
      tooltipClass: 'css_DesaPancurendang_2',
      displayLabel: 'Desa Pancurendang',
      legendImg: 'qgis2web/styles/legend/DesaPancurendang_2.png',
      fillColor: 'rgba(152,125,183,1.0)',
      hexColor: '#987db7',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaSawangan_1',
      globalVar: 'json_DesaSawangan_1',
      layerName: 'layer_DesaSawangan_1',
      paneName: 'pane_DesaSawangan_1',
      zIndex: 401,
      tooltipClass: 'css_DesaSawangan_1',
      displayLabel: 'Desa Sawangan',
      legendImg: 'qgis2web/styles/legend/DesaSawangan_1.png',
      fillColor: 'rgba(232,113,141,1.0)',
      hexColor: '#e8718d',
      strokeColor: 'rgba(35,35,35,1.0)'
    }
  ];

  /* 4 Layer Detail Point/Sebaran Bangunan Desa sesuai ekspor QGIS2WEB terbaru */
  var POINT_LAYER_DEFINITIONS = [
    {
      key: 'PointDesaAjibarangWetan_9',
      globalVar: 'json_PointDesaAjibarangWetan_9',
      villageKey: 'DesaAjibarangWetan_4',
      layerName: 'layer_PointDesaAjibarangWetan_9',
      paneName: 'pane_PointDesaAjibarangWetan_9',
      zIndex: 414,
      displayLabel: 'Point Desa Ajibarang Wetan',
      legendImg: 'qgis2web/styles/legend/PointDesaAjibarangWetan_9.png',
      fillColor: 'rgba(213,180,60,1.0)',
      hexColor: '#d5b43c',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'PointDesaPancasan_8',
      globalVar: 'json_PointDesaPancasan_8',
      villageKey: 'DesaPancasan_3',
      layerName: 'layer_PointDesaPancasan_8',
      paneName: 'pane_PointDesaPancasan_8',
      zIndex: 413,
      displayLabel: 'Point Desa Pancasan',
      legendImg: 'qgis2web/styles/legend/PointDesaPancasan_8.png',
      fillColor: 'rgba(135,39,10,1.0)',
      hexColor: '#87270a',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'PointDesaPancurendang_7',
      globalVar: 'json_PointDesaPancurendang_7',
      villageKey: 'DesaPancurendang_2',
      layerName: 'layer_PointDesaPancurendang_7',
      paneName: 'pane_PointDesaPancurendang_7',
      zIndex: 412,
      displayLabel: 'Point Desa Pancurendang',
      legendImg: 'qgis2web/styles/legend/PointDesaPancurendang_7.png',
      fillColor: 'rgba(133,182,111,1.0)',
      hexColor: '#85b66f',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'PointDesaSawangan_6',
      globalVar: 'json_PointDesaSawangan_6',
      villageKey: 'DesaSawangan_1',
      layerName: 'layer_PointDesaSawangan_6',
      paneName: 'pane_PointDesaSawangan_6',
      zIndex: 411,
      displayLabel: 'Point Desa Sawangan',
      legendImg: 'qgis2web/styles/legend/PointDesaSawangan_6.png',
      fillColor: 'rgba(106,213,237,1.0)',
      hexColor: '#6ad5ed',
      strokeColor: 'rgba(35,35,35,1.0)'
    }
  ];

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toNumber(val) {
    if (val === null || val === undefined || val === '') return null;
    if (typeof val === 'number') return Number.isFinite(val) ? val : null;
    var num = Number(String(val).replace(/,/g, '.').trim());
    return Number.isFinite(num) ? num : null;
  }

  function formatNumber(val) {
    var num = typeof val === 'number' ? val : toNumber(val);
    if (num === null) return '-';
    return new Intl.NumberFormat('id-ID').format(num);
  }

  function formatDecimal(val, digits) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return '-';
    return new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(val);
  }

  function formatKm2(val) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return '-';
    if (Math.abs(val - Math.round(val)) < 1e-6) {
      return formatNumber(Math.round(val));
    }
    return formatDecimal(val, 2);
  }

  /* Hitung luas geodesik poligon (m^2) langsung dari koordinat WGS84 asli */
  function ringAreaM2(coords) {
    var R = 6378137;
    var area = 0;
    if (!coords || coords.length < 3) return 0;
    for (var i = 0; i < coords.length; i++) {
      var p1 = coords[i];
      var p2 = coords[(i + 1) % coords.length];
      area +=
        (((p2[0] - p1[0]) * Math.PI) / 180) *
        (2 + Math.sin((p1[1] * Math.PI) / 180) + Math.sin((p2[1] * Math.PI) / 180));
    }
    return Math.abs((area * R * R) / 2);
  }

  function geometryAreaKm2(geometry) {
    if (!geometry || !geometry.coordinates) return 0;
    var polys =
      geometry.type === 'MultiPolygon'
        ? geometry.coordinates
        : geometry.type === 'Polygon'
          ? [geometry.coordinates]
          : [];
    var totalM2 = 0;
    for (var p = 0; p < polys.length; p++) {
      var rings = polys[p];
      if (!rings.length) continue;
      totalM2 += ringAreaM2(rings[0]);
      for (var h = 1; h < rings.length; h++) {
        totalM2 -= ringAreaM2(rings[h]);
      }
    }
    return totalM2 / 1e6;
  }

  function countSubPolygons(geometry) {
    if (!geometry || !geometry.coordinates) return 0;
    if (geometry.type === 'MultiPolygon') return geometry.coordinates.length;
    if (geometry.type === 'Polygon') return 1;
    return 1;
  }

  function computeBounds(geometry) {
    var minLat = Infinity;
    var minLng = Infinity;
    var maxLat = -Infinity;
    var maxLng = -Infinity;

    function visitCoords(node) {
      if (!Array.isArray(node)) return;
      if (typeof node[0] === 'number' && typeof node[1] === 'number') {
        var lng = node[0];
        var lat = node[1];
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
      } else {
        for (var i = 0; i < node.length; i++) {
          visitCoords(node[i]);
        }
      }
    }

    if (geometry && geometry.coordinates) {
      visitCoords(geometry.coordinates);
    }

    if (!Number.isFinite(minLat)) return null;
    return [
      [minLat, minLng],
      [maxLat, maxLng]
    ];
  }

  var cachedVillages = null;
  var cachedPointLayers = null;
  var cachedBoundary = null;

  function loadBoundaryLayer() {
    if (cachedBoundary !== null) return cachedBoundary;
    var def = BOUNDARY_LAYER_DEFINITION;
    var geojson = global[def.globalVar];
    if (!geojson || !Array.isArray(geojson.features) || !geojson.features.length) {
      cachedBoundary = false;
      return null;
    }
    var feature = geojson.features[0];
    var props = feature.properties || {};
    var areaKm2 = geometryAreaKm2(feature.geometry);
    cachedBoundary = {
      key: def.key,
      layerName: def.layerName,
      paneName: def.paneName,
      zIndex: def.zIndex,
      displayLabel: def.displayLabel,
      legendImg: def.legendImg,
      strokeColor: def.strokeColor,
      hexColor: def.hexColor,
      geojson: geojson,
      feature: feature,
      properties: props,
      bounds: computeBounds(feature.geometry),
      kodeKec: props.kode_kec || '33.02.14',
      kecamata: props.kecamata || 'Ajibarang',
      kabKota: props.kab_kota || 'Banyumas',
      provinsi: props.provinsi || 'Jawa Tengah',
      nama: props.nama || 'Kecamatan Ajibarang',
      labelFull: props.label || '',
      areaKm2: areaKm2,
      areaHa: areaKm2 * 100
    };
    return cachedBoundary;
  }

  function loadPointLayers() {
    if (cachedPointLayers) return cachedPointLayers;
    var records = [];
    for (var i = 0; i < POINT_LAYER_DEFINITIONS.length; i++) {
      var def = POINT_LAYER_DEFINITIONS[i];
      var geojson = global[def.globalVar];
      if (!geojson || !Array.isArray(geojson.features) || !geojson.features.length) {
        continue;
      }
      var feature = geojson.features[0];
      var props = feature.properties || {};
      records.push({
        key: def.key,
        villageKey: def.villageKey,
        layerName: def.layerName,
        paneName: def.paneName,
        zIndex: def.zIndex,
        displayLabel: def.displayLabel,
        legendImg: def.legendImg,
        fillColor: def.fillColor,
        hexColor: def.hexColor,
        strokeColor: def.strokeColor,
        geojson: geojson,
        feature: feature,
        properties: props,
        subPolygonCount: countSubPolygons(feature.geometry),
        kodeKd: props.kode_kd || '',
        kelDesa: props.kel_desa || ''
      });
    }
    cachedPointLayers = records;
    return cachedPointLayers;
  }

  function loadVillagesFromQgisGlobals() {
    if (cachedVillages) return cachedVillages;

    var records = [];
    for (var i = 0; i < LAYER_DEFINITIONS.length; i++) {
      var def = LAYER_DEFINITIONS[i];
      var geojson = global[def.globalVar];
      if (!geojson || !Array.isArray(geojson.features) || !geojson.features.length) {
        continue;
      }

      var feature = geojson.features[0];
      var props = feature.properties || {};
      var areaKm2 = geometryAreaKm2(feature.geometry);
      var jmlPendNum = toNumber(props.JmlPend);
      var luasWilNum = toNumber(props.LuasWil);

      records.push({
        key: def.key,
        layerName: def.layerName,
        paneName: def.paneName,
        zIndex: def.zIndex,
        tooltipClass: def.tooltipClass,
        legendImg: def.legendImg,
        fillColor: def.fillColor,
        hexColor: def.hexColor,
        strokeColor: def.strokeColor,
        geojson: geojson,
        feature: feature,
        properties: props,
        crsName:
          geojson.crs && geojson.crs.properties && geojson.crs.properties.name
            ? geojson.crs.properties.name
            : 'urn:ogc:def:crs:OGC:1.3:CRS84',
        bounds: computeBounds(feature.geometry),
        fid: props.fid,
        kodeKd: props.kode_kd || def.key,
        kodeKec: props.kode_kec || '-',
        kodeKk: props.kode_kk || '-',
        kodePro: props.kode_pro || '-',
        kelDesa: props.kel_desa || def.displayLabel,
        oriName: props.ori_name || props.kel_desa || '',
        nama: props.nama || def.displayLabel,
        jenisKd: props.jenis_kd || 'Desa',
        kecamata: props.kecamata || 'Ajibarang',
        kabKota: props.kab_kota || 'Banyumas',
        provinsi: props.provinsi || 'Jawa Tengah',
        tipeKd: props.tipe_kd,
        labelFull: props.label || '',
        jmlPend: jmlPendNum,
        jmlPendRaw: props.JmlPend !== undefined && props.JmlPend !== null ? String(props.JmlPend) : null,
        luasWil: luasWilNum,
        luasWilRaw: props.LuasWil !== undefined && props.LuasWil !== null ? String(props.LuasWil) : null,
        luasKm2: luasWilNum !== null ? luasWilNum / 10000 : areaKm2,
        luasHa: luasWilNum !== null ? luasWilNum / 100 : areaKm2 * 100,
        areaKm2: areaKm2,
        areaHa: areaKm2 * 100
      });
    }

    cachedVillages = records;
    return cachedVillages;
  }

  function getVillages() {
    return loadVillagesFromQgisGlobals().slice();
  }

  function getPointLayers() {
    return loadPointLayers().slice();
  }

  function getBoundaryLayer() {
    return loadBoundaryLayer() || null;
  }

  function getVillagesAlphabetical() {
    return getVillages().sort(function (a, b) {
      return a.kelDesa.localeCompare(b.kelDesa, 'id');
    });
  }

  function findVillage(query) {
    if (!query) return null;
    var q = String(query).trim().toLowerCase();
    var list = loadVillagesFromQgisGlobals();
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      if (
        String(v.kodeKd).toLowerCase() === q ||
        String(v.key).toLowerCase() === q ||
        String(v.layerName).toLowerCase() === q ||
        String(v.kelDesa).toLowerCase() === q ||
        String(v.nama).toLowerCase() === q ||
        String(v.oriName).toLowerCase() === q
      ) {
        return v;
      }
    }
    return null;
  }

  function getSummaryStats() {
    var list = loadVillagesFromQgisGlobals();
    var pointLayers = loadPointLayers();
    var boundary = loadBoundaryLayer();

    var kecamatanSet = {};
    var totalPenduduk = 0;
    var hasPenduduk = false;
    var totalLuasWilAttr = 0;
    var hasLuasWil = false;
    var totalVillageAreaKm2 = 0;

    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      if (v.kodeKec && v.kodeKec !== '-') {
        kecamatanSet[v.kodeKec] = true;
      } else if (v.kecamata) {
        kecamatanSet[v.kecamata] = true;
      }
      if (v.jmlPend !== null) {
        totalPenduduk += v.jmlPend;
        hasPenduduk = true;
      }
      if (v.luasWil !== null) {
        totalLuasWilAttr += v.luasWil;
        hasLuasWil = true;
      }
      totalVillageAreaKm2 += v.areaKm2 || 0;
    }

    if (boundary && boundary.kodeKec) {
      kecamatanSet[boundary.kodeKec] = true;
    }

    var totalPointPolygons = 0;
    for (var p = 0; p < pointLayers.length; p++) {
      totalPointPolygons += pointLayers[p].subPolygonCount || 0;
    }

    var manifest = global.OGIS_LAYER_MANIFEST || null;

    return {
      totalKecamatan: Object.keys(kecamatanSet).length,
      totalDesa: list.length,
      totalPointLayers: pointLayers.length,
      totalPointPolygons: totalPointPolygons,
      totalBoundaryLayers: boundary ? 1 : 0,
      totalVectorLayers: list.length + pointLayers.length + (boundary ? 1 : 0),
      totalPenduduk: hasPenduduk ? totalPenduduk : null,
      totalLuasWilAttr: hasLuasWil ? totalLuasWilAttr : null,
      totalLuasKm2: hasLuasWil ? totalLuasWilAttr / 10000 : totalVillageAreaKm2,
      totalLuasHa: hasLuasWil ? totalLuasWilAttr / 100 : totalVillageAreaKm2 * 100,
      totalAreaKm2: totalVillageAreaKm2,
      totalAreaHa: totalVillageAreaKm2 * 100,
      kecamatanAreaKm2: boundary ? boundary.areaKm2 : totalVillageAreaKm2,
      kecamatanAreaHa: boundary ? boundary.areaHa : totalVillageAreaKm2 * 100,
      crs: list.length ? list[0].crsName : 'CRS84 (WGS 84)',
      manifest: manifest,
      attributeCount: list.length ? Object.keys(list[0].properties).length : 0
    };
  }

  WebGIS.GISData = {
    DEFAULT_BOUNDS: DEFAULT_BOUNDS,
    BOUNDARY_LAYER_DEFINITION: BOUNDARY_LAYER_DEFINITION,
    LAYER_DEFINITIONS: LAYER_DEFINITIONS,
    POINT_LAYER_DEFINITIONS: POINT_LAYER_DEFINITIONS,
    getVillages: getVillages,
    getPointLayers: getPointLayers,
    getBoundaryLayer: getBoundaryLayer,
    getVillagesAlphabetical: getVillagesAlphabetical,
    findVillage: findVillage,
    getSummaryStats: getSummaryStats,
    escapeHtml: escapeHtml,
    formatNumber: formatNumber,
    formatDecimal: formatDecimal,
    formatKm2: formatKm2
  };
})(window);
