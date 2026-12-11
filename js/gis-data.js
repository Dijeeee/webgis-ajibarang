/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Modul Data GIS Asli (QGIS2WEB Adapter)
   Membaca langsung file ekspor QGIS2WEB (data/*.js & layers_manifest.js)
   tanpa mengubah struktur geometri maupun atribut asli.
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  /* Batas awal peta sesuai ekspor qgis2web/index.html */
  var DEFAULT_BOUNDS = [
    [-7.4639674593614, 109.03591925541386],
    [-7.387713285175566, 109.18457273242069]
  ];

  /* Definisi layer sesuai urutan & simbologi persis hasil ekspor QGIS2WEB */
  var LAYER_DEFINITIONS = [
    {
      key: 'DesaPancasan_5',
      globalVar: 'json_DesaPancasan_5',
      layerName: 'layer_DesaPancasan_5',
      paneName: 'pane_DesaPancasan_5',
      zIndex: 405,
      tooltipClass: 'css_DesaPancasan_5',
      displayLabel: 'Desa Pancasan',
      legendImg: 'qgis2web/legend/DesaPancasan_5.png',
      fillColor: 'rgba(243,166,178,1.0)',
      hexColor: '#f3a6b2',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaSawangan_4',
      globalVar: 'json_DesaSawangan_4',
      layerName: 'layer_DesaSawangan_4',
      paneName: 'pane_DesaSawangan_4',
      zIndex: 404,
      tooltipClass: 'css_DesaSawangan_4',
      displayLabel: 'Desa Sawangan',
      legendImg: 'qgis2web/legend/DesaSawangan_4.png',
      fillColor: 'rgba(232,113,141,1.0)',
      hexColor: '#e8718d',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaAjibarangWetan_3',
      globalVar: 'json_DesaAjibarangWetan_3',
      layerName: 'layer_DesaAjibarangWetan_3',
      paneName: 'pane_DesaAjibarangWetan_3',
      zIndex: 403,
      tooltipClass: 'css_DesaAjibarangWetan_3',
      displayLabel: 'Desa Ajibarang Wetan',
      legendImg: 'qgis2web/legend/DesaAjibarangWetan_3.png',
      fillColor: 'rgba(183,72,75,1.0)',
      hexColor: '#b7484b',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaPancurendang_2',
      globalVar: 'json_DesaPancurendang_2',
      layerName: 'layer_DesaPancurendang_2',
      paneName: 'pane_DesaPancurendang_2',
      zIndex: 402,
      tooltipClass: 'css_DesaPancurendang_2',
      displayLabel: 'Desa Pancurendang',
      legendImg: 'qgis2web/legend/DesaPancurendang_2.png',
      fillColor: 'rgba(152,125,183,1.0)',
      hexColor: '#987db7',
      strokeColor: 'rgba(35,35,35,1.0)'
    },
    {
      key: 'DesaLesmana_1',
      globalVar: 'json_DesaLesmana_1',
      layerName: 'layer_DesaLesmana_1',
      paneName: 'pane_DesaLesmana_1',
      zIndex: 401,
      tooltipClass: 'css_DesaLesmana_1',
      displayLabel: 'Desa Lesmana',
      legendImg: 'qgis2web/legend/DesaLesmana_1.png',
      fillColor: 'rgba(225,89,137,1.0)',
      hexColor: '#e15989',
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
        jmlPendRaw: props.JmlPend,
        luasWil: luasWilNum,
        luasWilRaw: props.LuasWil,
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
    var kecamatanSet = {};
    var totalPenduduk = 0;
    var hasPenduduk = false;
    var totalLuasWilAttr = 0;
    var hasLuasWil = false;
    var totalAreaKm2 = 0;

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
      totalAreaKm2 += v.areaKm2 || 0;
    }

    var manifest = global.OGIS_LAYER_MANIFEST || null;

    return {
      totalKecamatan: Object.keys(kecamatanSet).length,
      totalDesa: list.length,
      totalPenduduk: hasPenduduk ? totalPenduduk : null,
      totalLuasWilAttr: hasLuasWil ? totalLuasWilAttr : null,
      totalAreaKm2: totalAreaKm2,
      totalAreaHa: totalAreaKm2 * 100,
      crs: list.length ? list[0].crsName : 'CRS84 (WGS 84)',
      manifest: manifest,
      attributeCount: list.length ? Object.keys(list[0].properties).length : 0
    };
  }

  WebGIS.GISData = {
    DEFAULT_BOUNDS: DEFAULT_BOUNDS,
    LAYER_DEFINITIONS: LAYER_DEFINITIONS,
    getVillages: getVillages,
    getVillagesAlphabetical: getVillagesAlphabetical,
    findVillage: findVillage,
    getSummaryStats: getSummaryStats,
    escapeHtml: escapeHtml,
    formatNumber: formatNumber,
    formatDecimal: formatDecimal
  };
})(window);
