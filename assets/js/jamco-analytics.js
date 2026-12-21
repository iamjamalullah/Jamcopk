(function () {
  if (window.__jamcoGaInitialized) return;
  window.__jamcoGaInitialized = true;

  const cfg = window.JAMCO_CONFIG || {};
  const id = typeof cfg.ga4MeasurementId === 'string' ? cfg.ga4MeasurementId.trim() : '';

  if (id && /^G-[A-Z0-9]+$/i.test(id)) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    window.gtag('js', new Date());
    window.gtag('config', id);

    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js?id=' + id + '"]')) {
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
      document.head.appendChild(s);
    }
  }

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  window.jamcoTrackEvent = track;

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a, button');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    const onclick = link.getAttribute('onclick') || '';

    if (href.includes('wa.me')) {
      track('whatsapp_click', { event_category: 'engagement', link_location: window.location.pathname });
    } else if (href.startsWith('tel:')) {
      track('phone_click', { event_category: 'engagement', link_location: window.location.pathname });
    } else if (href.startsWith('mailto:')) {
      track('email_click', { event_category: 'engagement', link_location: window.location.pathname });
    } else if (onclick.includes('openQuoteModal') || href.includes('#enquiry') || href.includes('#estimator')) {
      track('request_quote_click', { event_category: 'engagement', link_location: window.location.pathname });
    }
  });

  function hydrateSocialLinks() {
    const socials = cfg.socialUrls || {};
    document.querySelectorAll('[data-social]').forEach(function (el) {
      const key = el.getAttribute('data-social');
      const url = typeof socials[key] === 'string' ? socials[key].trim() : '';
      if (url && /^https?:\/\//i.test(url)) {
        el.setAttribute('href', url);
        el.classList.remove('hidden');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateSocialLinks);
  } else {
    hydrateSocialLinks();
  }
})();
