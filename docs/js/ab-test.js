/* Sorana Landing Page A/B Test Router & Lightweight Recorder
 * Variant A: index.html (Classic full-scroll page)
 * Variant B: workspace.html (Streamlined tabbed workspace pitch)
 *
 * Optional Google Sheets recording:
 *   1. Create a Google Sheet -> Extensions -> Apps Script
 *   2. Deploy a Web App (doPost) that appends [new Date(), data.variant, data.event, data.target]
 *   3. Paste the Web App URL into SHEETS_WEBHOOK_URL below.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'sorana_ab_variant';
  var STATS_KEY = 'sorana_ab_stats';
  var SHEETS_WEBHOOK_URL = ''; // Optional: paste Google Apps Script Web App URL here

  var params = new URLSearchParams(window.location.search);
  var forced = (params.get('variant') || '').toUpperCase();
  var isBot = Boolean(navigator.webdriver) || /bot|crawl|spider|slurp|google|bing|duckduck|baidu|yandex/i.test(navigator.userAgent || '');

  var variant = null;
  if (forced === 'A' || forced === 'B') {
    variant = forced;
    try { localStorage.setItem(STORAGE_KEY, variant); } catch (e) {}
  } else {
    try { variant = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (variant !== 'A' && variant !== 'B') {
      variant = Math.random() < 0.5 ? 'A' : 'B';
      try { localStorage.setItem(STORAGE_KEY, variant); } catch (e) {}
    }
  }

  var path = window.location.pathname || '';
  var isVariantBPage = /\/workspace\.html$/i.test(path);

  if (!isBot) {
    if (!isVariantBPage && variant === 'B') {
      window.location.replace('workspace.html' + window.location.search + window.location.hash);
      return;
    }
    if (isVariantBPage && forced === 'A') {
      window.location.replace('index.html' + window.location.search + window.location.hash);
      return;
    }
  }

  var activeVariant = isVariantBPage ? 'B' : 'A';

  function readStats() {
    try {
      var raw = localStorage.getItem(STATS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { A: { views: 0, downloads: 0 }, B: { views: 0, downloads: 0 } };
  }

  function recordEvent(eventName, target) {
    var stats = readStats();
    if (!stats[activeVariant]) stats[activeVariant] = { views: 0, downloads: 0 };
    if (eventName === 'view') stats[activeVariant].views += 1;
    if (eventName === 'download') stats[activeVariant].downloads += 1;
    try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}

    if (SHEETS_WEBHOOK_URL) {
      var payload = JSON.stringify({
        event: eventName,
        variant: activeVariant,
        target: target || '',
        ts: new Date().toISOString()
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(SHEETS_WEBHOOK_URL, new Blob([payload], { type: 'text/plain;charset=utf-8' }));
      } else if (window.fetch) {
        fetch(SHEETS_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: payload
        }).catch(function () {});
      }
    }
  }

  if (!isBot) {
    recordEvent('view', activeVariant);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-download], .btn-store').forEach(function (el) {
      el.addEventListener('click', function () {
        var target = el.getAttribute('data-download') || 'store';
        recordEvent('download', target);
      });
    });

    document.querySelectorAll('[data-ab-switch]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var next = (el.getAttribute('data-ab-switch') || '').toUpperCase();
        if (next === 'A' || next === 'B') {
          try { localStorage.setItem(STORAGE_KEY, next); } catch (err) {}
          e.preventDefault();
          var dest = next === 'B' ? 'workspace.html?variant=b' : 'index.html?variant=a';
          window.location.href = dest;
        }
      });
    });
  });

  window.SORANA_AB = {
    variant: activeVariant,
    getStats: readStats,
    resetStats: function () {
      try { localStorage.removeItem(STATS_KEY); } catch (e) {}
    },
    switchVariant: function (next) {
      var v = (next || '').toUpperCase();
      if (v !== 'A' && v !== 'B') return;
      try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
      window.location.href = v === 'B' ? 'workspace.html?variant=b' : 'index.html?variant=a';
    }
  };
})();
