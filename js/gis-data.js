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
      strokeColor: 'rgba(35,35,35,1.0)',
      maxResolution: 2.5204019537035762,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19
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
      fillColor: 'rgba(229,182,54,1.0)',
      hexColor: '#e5b636',
      strokeColor: 'rgba(35,35,35,1.0)',
      maxResolution: 2.5204019537035762,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19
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
      strokeColor: 'rgba(35,35,35,1.0)',
      maxResolution: 2.5204019537035762,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19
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
      strokeColor: 'rgba(35,35,35,1.0)',
      maxResolution: 2.5204019537035762,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19
    }
  ];

  /* 18 Layer Tambahan (Jaringan Jalan, Sungai, dan Fasilitas/POI) persis skala zoom & simbologi QGIS2WEB */
  var EXTRA_LAYER_DEFINITIONS = [
    {
      key: 'JlKabupaten_14',
      globalVar: 'json_JlKabupaten_14',
      category: 'line',
      zIndex: 409,
      displayLabel: 'Jl. Kabupaten',
      legendImg: 'qgis2web/styles/legend/JlKabupaten_14.png',
      strokeColor: 'rgba(137,163,190,1.0)',
      hexColor: '#89a3be',
      weight: 4.5,
      maxResolution: null,
      minResolution: null,
      labelField: 'Nama Jalan'
    },
    {
      key: 'JlDesa_12',
      globalVar: 'json_JlDesa_12',
      category: 'line',
      zIndex: 408,
      displayLabel: 'Jl. Desa',
      legendImg: 'qgis2web/styles/legend/JlDesa_12_0.png',
      strokeColor: 'rgba(135,39,10,1.0)',
      hexColor: '#87270a',
      weight: 3.4,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'Nama Jalan'
    },
    {
      key: 'JlPTSemenBima_13',
      globalVar: 'json_JlPTSemenBima_13',
      category: 'line',
      zIndex: 408,
      displayLabel: 'Jl. PT Semen Bima',
      legendImg: 'qgis2web/styles/legend/JlPTSemenBima_13.png',
      strokeColor: 'rgba(231,86,86,1.0)',
      hexColor: '#e75656',
      weight: 4.5,
      maxResolution: 3.500558269032745,
      minResolution: 0.7001116538065492,
      minZoomHint: 16,
      maxZoomHint: 17,
      labelField: 'NamaJalan'
    },
    {
      key: 'JlRW_10',
      globalVar: 'json_JlRW_10',
      category: 'line',
      zIndex: 407,
      displayLabel: 'Jl. RW',
      legendImg: 'qgis2web/styles/legend/JlRW_10_0.png',
      strokeColor: 'rgba(75,185,202,1.0)',
      hexColor: '#4bb9ca',
      weight: 1.9,
      maxResolution: 2.240357292180957,
      minResolution: 0.7001116538065492,
      minZoomHint: 17,
      maxZoomHint: 17,
      styleProp: 'Nama Jalan',
      stylesByValue: {
        'Jl. RW 001': { color: 'rgba(113,237,161,1.0)', weight: 1.9 },
        'Jl. RW 002': { color: 'rgba(226,115,184,1.0)', weight: 1.9 },
        'Jl. RW 003': { color: 'rgba(129,225,74,1.0)', weight: 1.9 },
        'Jl. RW 004': { color: 'rgba(221,204,75,1.0)', weight: 1.9 },
        'Jl. RW 005': { color: 'rgba(204,46,26,1.0)', weight: 1.9 },
        'Jl. RW 006': { color: 'rgba(75,185,202,1.0)', weight: 1.9 }
      },
      labelField: 'Nama Jalan'
    },
    {
      key: 'JlRT_11',
      globalVar: 'json_JlRT_11',
      category: 'line',
      zIndex: 407,
      displayLabel: 'Jl. RT',
      legendImg: 'qgis2web/styles/legend/JlRT_11_0.png',
      strokeColor: 'rgba(113,221,81,1.0)',
      hexColor: '#71dd51',
      weight: 1.6,
      maxResolution: 1.4002233076130983,
      minResolution: 0.28004466152261964,
      minZoomHint: 17,
      maxZoomHint: 19,
      styleProp: 'Nama Jalan',
      stylesByValue: {
        'Jl. RT 001': { color: 'rgba(113,221,81,1.0)', weight: 1.6 },
        'Jl. RT 003': { color: 'rgba(212,232,27,1.0)', weight: 1.6 },
        'Jl. RT 004': { color: 'rgba(214,53,93,1.0)', weight: 1.6 },
        'Jl. RT 005': { color: 'rgba(53,230,130,1.0)', weight: 1.6 },
        'Jl. RT 006': { color: 'rgba(228,98,217,1.0)', weight: 1.6 },
        'Jl. RT 007': { color: 'rgba(229,172,131,1.0)', weight: 1.6 },
        'Jl. RT 008': { color: 'rgba(77,205,217,1.0)', weight: 1.6 }
      },
      labelField: 'Nama Jalan'
    },
    {
      key: 'LineSawangan_15',
      globalVar: 'json_LineSawangan_15',
      category: 'line',
      zIndex: 406,
      displayLabel: 'Line Sawangan',
      legendImg: 'qgis2web/styles/legend/LineSawangan_15.png',
      strokeColor: 'rgba(255,234,0,1.0)',
      hexColor: '#ffea00',
      weight: 1.8,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19
    },
    {
      key: 'LineAjibarangWetan_16',
      globalVar: 'json_LineAjibarangWetan_16',
      category: 'line',
      zIndex: 406,
      displayLabel: 'Line Ajibarang Wetan',
      legendImg: 'qgis2web/styles/legend/LineAjibarangWetan_16_0.png',
      strokeColor: 'rgba(217,29,26,1.0)',
      hexColor: '#d91d1a',
      weight: 1.8,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      styleProp: 'highway',
      stylesByValue: {
        residential: { color: 'rgba(217,29,26,1.0)', weight: 1.8 },
        service: { color: 'rgba(205,207,112,1.0)', weight: 1.8 },
        tertiary: { color: 'rgba(137,163,190,1.0)', weight: 4.5 },
        trunk: { color: 'rgba(137,163,190,1.0)', weight: 4.5 },
        trunk_link: { color: 'rgba(96,214,216,1.0)', weight: 1.8 }
      },
      labelField: 'name'
    },
    {
      key: 'LinePancurendang_17',
      globalVar: 'json_LinePancurendang_17',
      category: 'line',
      zIndex: 406,
      displayLabel: 'Line Pancurendang',
      legendImg: 'qgis2web/styles/legend/LinePancurendang_17_0.png',
      strokeColor: 'rgba(38,0,255,1.0)',
      hexColor: '#2600ff',
      weight: 1.8,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      styleProp: 'highway',
      stylesByValue: {
        living_street: { color: 'rgba(38,0,255,1.0)', weight: 1.8 },
        residential: { color: 'rgba(214,92,87,1.0)', weight: 1.8 },
        service: { color: 'rgba(213,81,209,1.0)', weight: 1.8 },
        tertiary: { color: 'rgba(122,217,219,1.0)', weight: 1.8 },
        trunk: { color: 'rgba(137,163,190,1.0)', weight: 4.5 }
      }
    },
    {
      key: 'Sungai_27',
      globalVar: 'json_Sungai_27',
      category: 'line',
      zIndex: 409,
      displayLabel: 'Sungai',
      legendImg: 'qgis2web/styles/legend/Sungai_27_0.png',
      strokeColor: 'rgba(145,218,238,1.0)',
      hexColor: '#91daee',
      weight: 2.4,
      maxResolution: null,
      minResolution: null,
      styleProp: 'NamaSungai',
      stylesByValue: {
        'Kali Gede Wlaharsari - Tipar': { color: 'rgba(145,218,238,1.0)', weight: 4.5 },
        'Kali Karang Dawung': { color: 'rgba(153,222,235,1.0)', weight: 2.0 },
        'Kali Sabrang': { color: 'rgba(153,222,235,1.0)', weight: 2.0 },
        'Kali wangan Sawangan': { color: 'rgba(153,222,235,1.0)', weight: 2.0 },
        'Sungai mata air gunung': { color: 'rgba(153,222,235,1.0)', weight: 2.0 },
        'Tanjilik Sungai Tajum': { color: 'rgba(153,222,235,1.0)', weight: 2.0 }
      },
      labelField: 'NamaSungai'
    },
    {
      key: 'RumahSaya_18',
      globalVar: 'json_RumahSaya_18',
      category: 'poi',
      zIndex: 438,
      displayLabel: 'Rumah Saya',
      legendImg: 'qgis2web/styles/home_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg',
      iconSrc: 'qgis2web/styles/home_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg',
      fillColor: '#1e293b',
      hexColor: '#1e293b',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 3.080491276748816,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaRumah'
    },
    {
      key: 'Pendidikan_19',
      globalVar: 'json_Pendidikan_19',
      category: 'poi',
      zIndex: 437,
      displayLabel: 'Pendidikan',
      legendImg: 'qgis2web/styles/legend/Pendidikan_19.png',
      iconSrc: 'qgis2web/styles/school_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg',
      badgeBg: 'rgba(47,158,109,1.0)',
      badgeBorder: 'rgba(255,255,255,0.9)',
      fillColor: '#2f9e6d',
      hexColor: '#2f9e6d',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 3.080491276748816,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'Ibadah_20',
      globalVar: 'json_Ibadah_20',
      category: 'poi',
      zIndex: 436,
      displayLabel: 'Ibadah',
      legendImg: 'qgis2web/styles/mosque_24dp_4B77D1_FILL0_wght400_GRAD0_opsz24.svg',
      iconSrc: 'qgis2web/styles/mosque_24dp_4B77D1_FILL0_wght400_GRAD0_opsz24.svg',
      fillColor: '#4b77d1',
      hexColor: '#4b77d1',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'Hiburan_21',
      globalVar: 'json_Hiburan_21',
      category: 'poi',
      zIndex: 435,
      displayLabel: 'Hiburan',
      legendImg: 'qgis2web/styles/pool_24dp_0000F5_FILL0_wght400_GRAD0_opsz24.svg',
      iconSrc: 'qgis2web/styles/pool_24dp_0000F5_FILL0_wght400_GRAD0_opsz24.svg',
      iconProp: 'NamaTempat',
      iconsByValue: {
        'Dream Land Futsal Centre': 'qgis2web/styles/sports_soccer_24dp_0000F5_FILL0_wght400_GRAD0_opsz24.svg',
        'Dream Land Park': 'qgis2web/styles/pool_24dp_0000F5_FILL0_wght400_GRAD0_opsz24.svg',
        'Kolam Renang Tirta Alami': 'qgis2web/styles/pool_24dp_0000F5_FILL0_wght400_GRAD0_opsz24_1.svg'
      },
      fillColor: '#0000f5',
      hexColor: '#0000f5',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 3.080491276748816,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'Industri_22',
      globalVar: 'json_Industri_22',
      category: 'poi',
      zIndex: 434,
      displayLabel: 'Industri',
      legendImg: 'qgis2web/styles/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg',
      iconSrc: 'qgis2web/styles/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg',
      fillColor: '#1e293b',
      hexColor: '#1e293b',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 7.00111653806549,
      minResolution: 0.28004466152261964,
      minZoomHint: 15,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'InfrastrukturFasilitasPublik_23',
      globalVar: 'json_InfrastrukturFasilitasPublik_23',
      category: 'poi',
      zIndex: 433,
      displayLabel: 'Infrastruktur & Fasilitas Publik',
      legendImg: 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24.svg',
      iconSrc: 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24.svg',
      iconProp: 'NamaTempat',
      iconsByValue: {
        'Jembatan Tajum Karangbawang': 'qgis2web/styles/outdoor_garden_24dp_7A2917_FILL0_wght400_GRAD0_opsz24.svg',
        'Kolam Kenang Buana Ikan': 'qgis2web/styles/set_meal_24dp_274483_FILL0_wght400_GRAD0_opsz24.svg',
        'Lapangan Adisana': 'qgis2web/styles/check_box_outline_blank_24dp_18333C_FILL0_wght400_GRAD0_opsz24.svg',
        'Makom mbah bojong sari/mbah Laban': 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24.svg',
        'Tanjilik sungai tajum': 'qgis2web/styles/water_24dp_75FBFD_FILL0_wght400_GRAD0_opsz24.svg',
        'TPS & Budidaya Magot': 'qgis2web/styles/recycling_24dp_48752C_FILL0_wght400_GRAD0_opsz24.svg',
        'TPU  & Maqom Mbah Kyai Sholeh Musthofa': 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24_1.svg',
        'TPU Sabrang Gati': 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24_2.svg',
        'TPU Wlaharsari': 'qgis2web/styles/gate_24dp_BB271A_FILL0_wght400_GRAD0_opsz24_3.svg'
      },
      fillColor: '#0d9488',
      hexColor: '#0d9488',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'LayananKesehatan_24',
      globalVar: 'json_LayananKesehatan_24',
      category: 'poi',
      zIndex: 432,
      displayLabel: 'Layanan Kesehatan',
      legendImg: 'qgis2web/styles/legend/LayananKesehatan_24_0.png',
      iconSrc: 'qgis2web/styles/health_hospital.svg',
      badgeBg: 'rgba(247,251,255,1.0)',
      badgeBorder: 'rgba(35,35,35,1.0)',
      iconProp: 'NamaTempat',
      iconsByValue: {
        'Posyandu Bu Wiwin': 'qgis2web/styles/health_hospital.svg',
        'Posyandu Putra Jaya': 'qgis2web/styles/health_hospital_1.svg'
      },
      fillColor: '#dc2626',
      hexColor: '#dc2626',
      strokeColor: '#232323',
      radius: 6,
      maxResolution: 3.500558269032745,
      minResolution: 0.28004466152261964,
      minZoomHint: 16,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'LayananMasyarakat_25',
      globalVar: 'json_LayananMasyarakat_25',
      category: 'poi',
      zIndex: 431,
      displayLabel: 'Layanan Masyarakat',
      legendImg: 'qgis2web/styles/tourist_museum.svg',
      iconSrc: 'qgis2web/styles/tourist_museum.svg',
      fillColor: '#729b6f',
      hexColor: '#729b6f',
      strokeColor: '#ffffff',
      radius: 6,
      maxResolution: 7.00111653806549,
      minResolution: 0.28004466152261964,
      minZoomHint: 15,
      maxZoomHint: 19,
      labelField: 'NamaTempat'
    },
    {
      key: 'PointAjibarangWetan_26',
      globalVar: 'json_PointAjibarangWetan_26',
      category: 'poi',
      zIndex: 430,
      displayLabel: 'Point Ajibarang Wetan',
      legendImg: 'qgis2web/styles/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24_1.svg',
      iconSrc: 'qgis2web/styles/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24_1.svg',
      fillColor: '#1e293b',
      hexColor: '#1e293b',
      strokeColor: '#ffffff',
      radius: 5.5,
      maxResolution: 7.00111653806549,
      minResolution: 0.28004466152261964,
      minZoomHint: 15,
      maxZoomHint: 19,
      labelField: null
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
        maxResolution: def.maxResolution !== undefined ? def.maxResolution : null,
        minResolution: def.minResolution !== undefined ? def.minResolution : null,
        minZoomHint: def.minZoomHint || null,
        maxZoomHint: def.maxZoomHint || null,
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

  function loadExtraLayers() {
    var list = [];
    for (var i = 0; i < EXTRA_LAYER_DEFINITIONS.length; i++) {
      var def = EXTRA_LAYER_DEFINITIONS[i];
      var geojson = global[def.globalVar];
      if (!geojson || !Array.isArray(geojson.features) || !geojson.features.length) continue;
      list.push({
        key: def.key,
        globalVar: def.globalVar,
        category: def.category,
        paneName: 'pane_' + def.key,
        zIndex: def.zIndex,
        displayLabel: def.displayLabel,
        legendImg: def.legendImg,
        strokeColor: def.strokeColor,
        fillColor: def.fillColor || def.strokeColor,
        hexColor: def.hexColor,
        weight: def.weight || 2,
        radius: def.radius || 5.5,
        maxResolution: def.maxResolution !== undefined ? def.maxResolution : null,
        minResolution: def.minResolution !== undefined ? def.minResolution : null,
        minZoomHint: def.minZoomHint || null,
        maxZoomHint: def.maxZoomHint || null,
        styleProp: def.styleProp || null,
        stylesByValue: def.stylesByValue || null,
        iconSrc: def.iconSrc || null,
        iconProp: def.iconProp || null,
        iconsByValue: def.iconsByValue || null,
        badgeBg: def.badgeBg || null,
        badgeBorder: def.badgeBorder || null,
        labelField: def.labelField || null,
        featureCount: geojson.features.length,
        geojson: geojson
      });
    }
    return list;
  }

  function getExtraLayers() {
    return loadExtraLayers().slice();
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
    var extraLayers = loadExtraLayers();
    var lineCount = 0;
    var poiCount = 0;
    for (var e = 0; e < extraLayers.length; e++) {
      if (extraLayers[e].category === 'line') lineCount += 1;
      else if (extraLayers[e].category === 'poi') poiCount += 1;
    }

    return {
      totalKecamatan: Object.keys(kecamatanSet).length,
      totalDesa: list.length,
      totalPointLayers: pointLayers.length,
      totalPointPolygons: totalPointPolygons,
      totalBoundaryLayers: boundary ? 1 : 0,
      totalLineLayers: lineCount,
      totalPoiLayers: poiCount,
      totalExtraLayers: extraLayers.length,
      totalVectorLayers: list.length + pointLayers.length + (boundary ? 1 : 0) + extraLayers.length,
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
    EXTRA_LAYER_DEFINITIONS: EXTRA_LAYER_DEFINITIONS,
    getVillages: getVillages,
    getPointLayers: getPointLayers,
    getBoundaryLayer: getBoundaryLayer,
    getExtraLayers: getExtraLayers,
    getVillagesAlphabetical: getVillagesAlphabetical,
    findVillage: findVillage,
    getSummaryStats: getSummaryStats,
    escapeHtml: escapeHtml,
    formatNumber: formatNumber,
    formatDecimal: formatDecimal,
    formatKm2: formatKm2
  };
})(window);
