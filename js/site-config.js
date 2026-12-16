/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Konfigurasi Identitas Wilayah & Firebase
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
    /* Konfigurasi Firebase Firestore untuk penghitung kunjungan real-time.
       Isi apiKey & appId dari Firebase Console -> Project Settings -> Your apps (Web)
       untuk mengaktifkan streaming real-time penuh (onSnapshot). */
    firebase: {
      apiKey: 'AIzaSyAAVkIGODeW_LbbC6M3FkiKq3DPiyXFNpk',
      authDomain: 'webgis-ajibarang.firebaseapp.com',
      projectId: 'webgis-ajibarang',
      storageBucket: 'webgis-ajibarang.firebasestorage.app',
      messagingSenderId: '857186384863',
      appId: '1:857186384863:web:f80937fe80bf0aa6aa226a',
      collection: 'stats',
      document: 'visitors'
    }
  };
})(window);
