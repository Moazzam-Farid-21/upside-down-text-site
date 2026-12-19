/*
  Google Analytics 4 loader.

  To turn it on, put your real Measurement ID between the quotes below
  (it looks like G-ABC123XYZ4) and push the change to GitHub.
  Leave it empty and this file makes no network requests and sends nothing.

  Before you turn it on:
  - Update the Analytics section of /privacy so it describes Google Analytics.
  - If you serve visitors in the EEA, UK or Switzerland, set up a consent
    management platform first (see the deployment notes).

  What is sent: only the event name and the tab name (mode). The text a
  visitor types is never sent.
*/
(function () {
  var GA_MEASUREMENT_ID = 'G-KJJRWVMRKK'; // <-- PUT YOUR REAL ID HERE, e.g. 'G-ABC123XYZ4'

  var ALLOWED_EVENTS = { generate_text: 1, copy_text: 1, select_mode: 1 };
  var ALLOWED_MODES = { updown: 1, reversedflip: 1, reverse: 1, mirror: 1, fancy: 1, decode: 1 };

  window.siteTrack = function () {};                       // no-op while disabled
  if (!/^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID)) return;  // not configured: stop here

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Start with every storage type denied. Update these only when a consent
  // tool has recorded the visitor's choice.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  try {
    if (localStorage.getItem('site-analytics-consent') === 'granted') {
      gtag('consent', 'update', { analytics_storage: 'granted' });
    }
  } catch (e) {}


  // Simple consent banner: analytics cookies stay denied until the visitor accepts.
  try {
    if (!localStorage.getItem('site-analytics-consent')) {
      var bar=document.createElement('div');
      bar.setAttribute('role','dialog'); bar.setAttribute('aria-label','Analytics consent');
      bar.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;padding:14px 16px;border-radius:14px;background:#1c1917;color:#fafaf9;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)';
      bar.innerHTML='We use Google Analytics to understand visits. The text you type is never sent. <a href="/privacy" style="color:#fbbf24">Privacy policy</a><div style="margin-top:10px;display:flex;gap:8px"><button id="ga-accept" style="flex:1;padding:9px;border:0;border-radius:9px;background:#f59e0b;color:#1c1917;font-weight:700;cursor:pointer">Accept</button><button id="ga-decline" style="flex:1;padding:9px;border:1px solid #78716c;border-radius:9px;background:transparent;color:#fafaf9;cursor:pointer">Decline</button></div>';
      document.body.appendChild(bar);
      document.getElementById('ga-accept').onclick=function(){try{localStorage.setItem('site-analytics-consent','granted')}catch(e){} gtag('consent','update',{analytics_storage:'granted'}); bar.remove();};
      document.getElementById('ga-decline').onclick=function(){try{localStorage.setItem('site-analytics-consent','denied')}catch(e){} bar.remove();};
    }
  } catch(e) {}

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  window.siteTrack = function (name, params) {
    if (!ALLOWED_EVENTS[name]) return;
    var mode = params && ALLOWED_MODES[params.mode] ? params.mode : 'unknown';
    gtag('event', name, { mode: mode });   // nothing else is ever sent
  };
})();
