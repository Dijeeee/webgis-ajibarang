/* ==========================================================================
   WebGIS Kecamatan Ajibarang - Layout, Navigasi, Transisi & Notifikasi Toast
   ========================================================================== */

(function (global) {
  'use strict';

  var WebGIS = (global.WebGIS = global.WebGIS || {});

  function getToastContainer() {
    var container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(options) {
    var opts = options || {};
    var type = opts.type || 'info';
    var title = opts.title || 'Informasi';
    var message = opts.message || '';
    var duration = typeof opts.duration === 'number' ? opts.duration : 4500;

    var container = getToastContainer();
    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.setAttribute('role', 'status');

    var body = document.createElement('div');
    body.className = 'toast-body';

    var titleEl = document.createElement('div');
    titleEl.className = 'toast-title';
    titleEl.textContent = title;
    body.appendChild(titleEl);

    if (message) {
      var msgEl = document.createElement('div');
      msgEl.className = 'toast-message';
      msgEl.textContent = message;
      body.appendChild(msgEl);
    }

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close';
    closeBtn.setAttribute('aria-label', 'Tutup notifikasi');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    });

    toast.appendChild(body);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    if (duration > 0) {
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, duration);
    }
  }

  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 8) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initActiveNav() {
    var activePage = document.body.getAttribute('data-page');
    if (!activePage) return;

    var links = document.querySelectorAll('[data-nav-page]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (link.getAttribute('data-nav-page') === activePage) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    }
  }

  function initMobileMenu() {
    var toggleBtn = document.getElementById('navbar-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!drawer.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
      if (
        drawer.classList.contains('is-open') &&
        !drawer.contains(e.target) &&
        !toggleBtn.contains(e.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initBackButtons() {
    var backBtns = document.querySelectorAll('[data-go-back]');
    for (var i = 0; i < backBtns.length; i++) {
      backBtns[i].addEventListener('click', function (e) {
        e.preventDefault();
        if (window.history.length > 1 && document.referrer) {
          window.history.back();
        } else {
          window.location.href = this.getAttribute('data-fallback-href') || 'index.html';
        }
      });
    }
  }

  function initPageTransitions() {
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest('a[href]');
      if (!anchor) return;
      if (
        anchor.target === '_blank' ||
        anchor.hasAttribute('download') ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      var href = anchor.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^https?:|^mailto:|^tel:/i.test(href)) {
        return;
      }

      document.body.classList.add('is-leaving');
    });
  }

  function getQueryParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (err) {
      return null;
    }
  }

  function setQueryParam(name, value) {
    try {
      var url = new URL(window.location.href);
      if (value) {
        url.searchParams.set(name, value);
      } else {
        url.searchParams.delete(name);
      }
      window.history.replaceState({}, '', url.toString());
    } catch (err) {
      /* Abaikan jika browser membatasi replaceState pada mode file:// tertentu */
    }
  }

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.getAttribute('data-loaded') === '1') {
          resolve();
        } else {
          existing.addEventListener('load', function () {
            resolve();
          });
          existing.addEventListener('error', reject);
        }
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.addEventListener('load', function () {
        s.setAttribute('data-loaded', '1');
        resolve();
      });
      s.addEventListener('error', reject);
      document.head.appendChild(s);
    });
  }

  function initVisitorCounter() {
    var valEl = document.getElementById('visitor-counter-value');
    var wrapEl = document.getElementById('visitor-counter');
    if (!valEl) return;

    var STORAGE_KEY = 'webgis_ajibarang_visit_count';
    var SESSION_KEY = 'webgis_ajibarang_session_counted';
    var SESSION_FS_KEY = 'webgis_ajibarang_firestore_counted';

    function renderCount(num) {
      if (typeof num !== 'number' || !Number.isFinite(num)) return;
      valEl.textContent = new Intl.NumberFormat('id-ID').format(num);
    }

    function setLiveTooltip(text) {
      if (wrapEl) wrapEl.setAttribute('title', text);
    }

    /* 1. Tampilkan hitungan lokal sementara sebagai fallback cepat / mode offline */
    var localCount = 0;
    try {
      var saved = parseInt(window.localStorage.getItem(STORAGE_KEY) || '0', 10);
      localCount = Number.isFinite(saved) && saved > 0 ? saved : 0;
      if (!window.sessionStorage.getItem(SESSION_KEY)) {
        localCount += 1;
        window.localStorage.setItem(STORAGE_KEY, String(localCount));
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else if (localCount === 0) {
        localCount = 1;
      }
    } catch (err) {
      localCount = 1;
    }
    renderCount(localCount);

    var cfg = (WebGIS.CONFIG && WebGIS.CONFIG.firebase) || null;
    if (!cfg || !cfg.projectId) return;

    var col = cfg.collection || 'stats';
    var docId = cfg.document || 'visitors';
    var alreadyIncremented = false;
    try {
      alreadyIncremented = Boolean(window.sessionStorage.getItem(SESSION_FS_KEY));
    } catch (e) {
      alreadyIncremented = false;
    }

    function markSessionCounted(total) {
      try {
        window.sessionStorage.setItem(SESSION_FS_KEY, '1');
        if (typeof total === 'number' && Number.isFinite(total)) {
          window.localStorage.setItem(STORAGE_KEY, String(total));
        }
      } catch (e) {}
    }

    /* 2. Mode Real-Time Penuh (Firebase JS SDK + onSnapshot) jika apiKey sudah diisi */
    if (cfg.apiKey && cfg.appId) {
      var sdkBase = 'https://www.gstatic.com/firebasejs/10.14.1/';
      loadScriptOnce(sdkBase + 'firebase-app-compat.js')
        .then(function () {
          return loadScriptOnce(sdkBase + 'firebase-firestore-compat.js');
        })
        .then(function () {
          if (!global.firebase) return;
          if (!global.firebase.apps.length) {
            global.firebase.initializeApp({
              apiKey: cfg.apiKey,
              authDomain: cfg.authDomain || cfg.projectId + '.firebaseapp.com',
              projectId: cfg.projectId,
              storageBucket: cfg.storageBucket || '',
              messagingSenderId: cfg.messagingSenderId || '',
              appId: cfg.appId
            });
          }

          var db = global.firebase.firestore();
          var docRef = db.collection(col).doc(docId);

          var fsSdkWarned = false;
          function reportSdkIssue(err) {
            var code = err && err.code ? err.code : '';
            var msg = err && err.message ? err.message : String(err || 'Gagal terhubung ke Firestore');
            if (code === 'permission-denied') {
              setLiveTooltip('Firestore ditolak (permission-denied) - cek & Publish Rules di Firebase');
            } else {
              setLiveTooltip('Mode lokal (Firestore belum terhubung: ' + (code || 'error') + ')');
            }
            if (!fsSdkWarned && global.console && typeof global.console.warn === 'function') {
              fsSdkWarned = true;
              global.console.warn('[WebGIS Firestore SDK]', code || '', msg);
            }
          }

          docRef.onSnapshot(
            function (snap) {
              if (snap.exists && snap.data() && snap.data().total !== undefined) {
                var totalNum = parseInt(snap.data().total, 10);
                if (Number.isFinite(totalNum)) {
                  renderCount(totalNum);
                  setLiveTooltip('Total kunjungan real-time (Firebase Firestore)');
                }
              }
            },
            function (err) {
              reportSdkIssue(err);
            }
          );

          if (!alreadyIncremented) {
            docRef
              .set(
                {
                  total: global.firebase.firestore.FieldValue.increment(1),
                  updatedAt: global.firebase.firestore.FieldValue.serverTimestamp()
                },
                { merge: true }
              )
              .then(function () {
                markSessionCounted();
              })
              .catch(function (err) {
                reportSdkIssue(err);
              });
          }
        })
        .catch(function (err) {
          if (global.console && typeof global.console.warn === 'function') {
            global.console.warn('[WebGIS Firestore SDK Load]', err && err.message ? err.message : err);
          }
        });
      return;
    }

    /* 3. Mode Firestore REST API (aktif otomatis memakai projectId sebelum apiKey diisi) */
    if (typeof global.fetch !== 'function') return;

    var fsRestWarned = false;
    function reportRestIssue(status, detail) {
      var tooltipMsg =
        status === 403
          ? 'Firestore ditolak (HTTP 403) - pastikan Firestore Rules sudah di-Publish'
          : 'Mode lokal (Firestore REST HTTP ' + (status || 'offline') + ')';
      setLiveTooltip(tooltipMsg);
      if (!fsRestWarned && global.console && typeof global.console.warn === 'function') {
        fsRestWarned = true;
        global.console.warn('[WebGIS Firestore REST]', 'HTTP ' + (status || 'ERR'), detail || '');
      }
    }

    var baseUrl =
      'https://firestore.googleapis.com/v1/projects/' +
      encodeURIComponent(cfg.projectId) +
      '/databases/(default)/documents';
    var docPath =
      'projects/' +
      cfg.projectId +
      '/databases/(default)/documents/' +
      col +
      '/' +
      docId;
    var colUrl = baseUrl + '/' + encodeURIComponent(col);
    var docUrl = colUrl + '/' + encodeURIComponent(docId);

    function createInitialDoc() {
      return global
        .fetch(colUrl + '?documentId=' + encodeURIComponent(docId), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fields: {
              total: { integerValue: '1' }
            }
          })
        })
        .then(function (res) {
          if (res.ok) {
            renderCount(1);
            markSessionCounted(1);
            setLiveTooltip('Total kunjungan real-time (Firebase Firestore)');
            return null;
          }
          if (res.status === 409) {
            return commitIncrement();
          }
          return res.text().then(function (txt) {
            reportRestIssue(res.status, txt);
            return null;
          });
        })
        .catch(function (err) {
          reportRestIssue(0, err && err.message ? err.message : err);
        });
    }

    function fetchCurrentCount() {
      return global
        .fetch(docUrl, { method: 'GET' })
        .then(function (res) {
          if (res.ok) return res.json();
          if (res.status === 404) {
            setLiveTooltip('Dokumen statistik Firestore belum dibuat (menunggu kunjungan pertama)');
            return null;
          }
          return res.text().then(function (txt) {
            reportRestIssue(res.status, txt);
            return null;
          });
        })
        .then(function (data) {
          if (data && data.fields && data.fields.total && data.fields.total.integerValue !== undefined) {
            var num = parseInt(data.fields.total.integerValue, 10);
            if (Number.isFinite(num)) {
              renderCount(num);
              setLiveTooltip('Total kunjungan real-time (Firebase Firestore)');
            }
          }
        })
        .catch(function (err) {
          reportRestIssue(0, err && err.message ? err.message : err);
        });
    }

    function commitIncrement() {
      return global
        .fetch(baseUrl + ':commit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            writes: [
              {
                transform: {
                  document: docPath,
                  fieldTransforms: [
                    { fieldPath: 'total', increment: { integerValue: '1' } },
                    { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }
                  ]
                }
              }
            ]
          })
        })
        .then(function (res) {
          if (res.ok) return res.json();
          if (res.status === 404) {
            return createInitialDoc().then(function () {
              return null;
            });
          }
          return res.text().then(function (txt) {
            reportRestIssue(res.status, txt);
            return null;
          });
        })
        .then(function (result) {
          if (
            result &&
            result.writeResults &&
            result.writeResults[0] &&
            result.writeResults[0].transformResults &&
            result.writeResults[0].transformResults[0] &&
            result.writeResults[0].transformResults[0].integerValue !== undefined
          ) {
            var nextNum = parseInt(result.writeResults[0].transformResults[0].integerValue, 10);
            if (Number.isFinite(nextNum)) {
              renderCount(nextNum);
              markSessionCounted(nextNum);
              setLiveTooltip('Total kunjungan real-time (Firebase Firestore)');
              return;
            }
          }
          if (result !== null) {
            fetchCurrentCount();
          }
        })
        .catch(function (err) {
          reportRestIssue(0, err && err.message ? err.message : err);
        });
    }

    if (!alreadyIncremented) {
      commitIncrement();
    } else {
      fetchCurrentCount();
    }

    setInterval(function () {
      if (!document.hidden) {
        fetchCurrentCount();
      }
    }, 15000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initStickyHeader();
    initActiveNav();
    initMobileMenu();
    initBackButtons();
    initPageTransitions();
    initVisitorCounter();
  });

  WebGIS.UI = {
    showToast: showToast,
    getQueryParam: getQueryParam,
    setQueryParam: setQueryParam
  };
})(window);
