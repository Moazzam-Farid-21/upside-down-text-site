/*
  Google Analytics 4 loader. DISABLED BY DEFAULT.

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
  var GA_MEASUREMENT_ID = ' G-KJJRWVMRKK'; // <-- PUT YOUR REAL ID HERE, e.g. 'G-ABC123XYZ4'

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
