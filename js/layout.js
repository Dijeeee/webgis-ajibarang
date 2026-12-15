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

  function initVisitorCounter() {
    var valEl = document.getElementById('visitor-counter-value');
    var wrapEl = document.getElementById('visitor-counter');
    if (!valEl) return;

    var STORAGE_KEY = 'webgis_ajibarang_visit_count';
    var SESSION_KEY = 'webgis_ajibarang_session_counted';

    function renderCount(num) {
      valEl.textContent = new Intl.NumberFormat('id-ID').format(num);
    }

    var count = 0;
    try {
      var saved = parseInt(window.localStorage.getItem(STORAGE_KEY) || '0', 10);
      count = Number.isFinite(saved) && saved > 0 ? saved : 0;
      if (!window.sessionStorage.getItem(SESSION_KEY)) {
        count += 1;
        window.localStorage.setItem(STORAGE_KEY, String(count));
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else if (count === 0) {
        count = 1;
      }
    } catch (err) {
      count = 1;
    }
    renderCount(count);

    var cfg = WebGIS.CONFIG || {};
    if (cfg.visitorCounterEndpoint && typeof global.fetch === 'function') {
      global
        .fetch(cfg.visitorCounterEndpoint, { method: 'GET' })
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (data) {
          if (data && typeof data.count === 'number') {
            renderCount(data.count);
            if (wrapEl) {
              wrapEl.setAttribute('title', 'Total kunjungan real-time lintas pengguna');
            }
          }
        })
        .catch(function () {
          /* Tetap gunakan hitungan lokal jika offline */
        });
    }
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
