'use strict';
(() => {
  // One implementation for all MAP pages. No form field values are read or sent to Ads.
  const production = ['map.com.mx', 'www.map.com.mx', 'rfidexperts.com.mx', 'www.rfidexperts.com.mx'].includes(location.hostname);
  const qa = new URLSearchParams(location.search).get('map_qa') === '1';
  const enabled = production && !qa;
  const adsId = 'AW-18531856213';
  const formAction = adsId + '/9Z68CLGw-rIdENXe1oRF';
  const whatsappAction = adsId + '/ygxyCPH-8rIdENXe1oRF';
  const formIds = new Set(['cfbd011d-a830-44aa-a15f-5ee1a1d2f7d1', '7e06dec8-6340-4580-b053-a89a04abbb96', '8027282b-3a3b-4016-ad27-0161a6a1d8ec']);
  // Accept the new official form only on pages that embed it.
  const officialFormId = '5f4232c0-4ce3-4507-8932-6e1fee45e491';
  if (document.querySelector('.hs-form-frame[data-form-id="' + officialFormId + '"][data-portal-id="21981998"]')) {
    formIds.add(officialFormId);
  }
  const seen = new Set();
  let whatsappId;
  if (enabled) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', adsId, { allow_enhanced_conversions: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + adsId;
    document.head.append(script);
  }
  function record(action, id) {
    if (!enabled || typeof id !== 'string' || !id || seen.has(id)) return;
    const key = 'map_conversion:' + id;
    try { if (sessionStorage.getItem(key)) return; } catch (_) {}
    seen.add(id);
    window.gtag('event', 'conversion', { send_to: action, transaction_id: id });
    try { sessionStorage.setItem(key, '1'); } catch (_) {}
  }
  // HubSpot V4 emits success only after a completed submission, not a button click.
  window.addEventListener('hs-form-event:on-submission:success', event => {
    if (!enabled || !event.detail || !formIds.has(event.detail.formId)) return;
    try {
      const form = window.HubSpotFormsV4.getFormFromEvent(event);
      const id = form.getConversionId();
      if (typeof id !== 'string' || !id || form.getFormId() !== event.detail.formId) return;
      record(formAction, 'hubspot:' + id);
    } catch (_) { /* Missing confirmation is never counted as a lead. */ }
  });
  // This measures only opening WhatsApp, never a sent message or confirmed conversation.
  document.addEventListener('click', event => {
    const link = event.target.closest && event.target.closest('a[data-map-whatsapp]');
    if (!link || !event.isTrusted) return;
    const destination = new URL(link.href);
    if (destination.origin !== 'https://wa.me' || destination.pathname !== '/525549444499') return;
    let id = whatsappId;
    try { id = id || sessionStorage.getItem('map_whatsapp_session'); } catch (_) {}
    if (!id) {
      id = 'whatsapp:' + crypto.randomUUID();
      try { sessionStorage.setItem('map_whatsapp_session', id); } catch (_) {}
    }
    whatsappId = id;
    record(whatsappAction, id);
  });
})();
