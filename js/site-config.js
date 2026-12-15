/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Konfigurasi Identitas Wilayah
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  WebGIS.CONFIG = {
    appName: 'WebGIS Kecamatan',
    appFullTitle: 'Sistem Informasi Geografis Kecamatan Ajibarang',
    region: {
      kecamatan: 'Kecamatan Ajibarang',
      kabupaten: 'Kabupaten Banyumas',
      provinsi: 'Provinsi Jawa Tengah',
      kodeKecamatan: '33.02.14',
      mottoDaerah: 'Rarasing Rasa Wiwaraning Praja',
      logoPath: 'assets/img/logo-banyumas.png'
    },
    /* Opsional: isi URL endpoint API/Firebase untuk penghitung kunjungan global real-time */
    visitorCounterEndpoint: null
  };
})(window);
