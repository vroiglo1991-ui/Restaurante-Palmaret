/* ══════════════════════════════════════════════════════
   analytics.js — Google Analytics 4 (G-VBFS3BJW7T)
   Consent Mode v2 (RGPD / AEPD) + Eventos de conversión
   Restaurante El Palmaret (elpalmaret.com)
══════════════════════════════════════════════════════ */

(function () {
  const GA_ID = 'G-VBFS3BJW7T';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function getStoredConsent() {
    const mode = localStorage.getItem('palmaretCookieConsent');
    if (mode === 'true') {
      return { analytics: 'granted', marketing: 'granted' };
    }
    if (mode === 'custom') {
      return {
        analytics: localStorage.getItem('palmaretCookieAnalytics') === 'true' ? 'granted' : 'denied',
        marketing: localStorage.getItem('palmaretCookieMarketing') === 'true' ? 'granted' : 'denied'
      };
    }
    return { analytics: 'denied', marketing: 'denied' };
  }

  // 1. Consent Mode v2 antes de inicializar gtag
  const initial = getStoredConsent();
  gtag('consent', 'default', {
    ad_storage: initial.marketing,
    ad_user_data: initial.marketing,
    ad_personalization: initial.marketing,
    analytics_storage: initial.analytics,
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  gtag('js', new Date());
  gtag('config', GA_ID, {
    anonymize_ip: true,
    page_path: window.location.pathname
  });

  // Exponer función para actualizar consentimiento desde el banner de cookies
  window.updatePalmaretConsent = function updatePalmaretConsent(analyticsGranted, marketingGranted) {
    gtag('consent', 'update', {
      analytics_storage: analyticsGranted ? 'granted' : 'denied',
      ad_storage: marketingGranted ? 'granted' : 'denied',
      ad_user_data: marketingGranted ? 'granted' : 'denied',
      ad_personalization: marketingGranted ? 'granted' : 'denied'
    });
  };

  // Helper seguro para eventos de conversión
  function trackEvent(name, params) {
    try {
      gtag('event', name, params || {});
    } catch (e) {}
  }
  window.trackPalmaretEvent = trackEvent;

  // 2. Medición automática de conversiones clave del restaurante
  document.addEventListener('DOMContentLoaded', () => {
    // Detectar escaneo de QR en mesa (?utm_source=qr)
    const params = new URLSearchParams(window.location.search);
    if ((params.get('utm_source') || '').toLowerCase() === 'qr') {
      trackEvent('visita_qr', {
        qr_medium: params.get('utm_medium') || 'mesa',
        page_location: window.location.pathname
      });
    }

    // Delegación global de clics en enlaces de conversión
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (link) {
        const href = link.getAttribute('href') || '';
        const text = (link.textContent || '').trim().slice(0, 60);

        if (href.includes('booking.qamarero.com')) {
          trackEvent('click_reservar_online', {
            link_text: text,
            page_path: window.location.pathname
          });
        } else if (href.includes('wa.me/')) {
          const context = href.toLowerCase().includes('navidad')
            ? 'navidad'
            : href.toLowerCase().includes('evento') || href.toLowerCase().includes('may')
              ? 'evento'
              : 'reserva';
          trackEvent('click_whatsapp', {
            whatsapp_context: context,
            link_text: text,
            page_path: window.location.pathname
          });
        } else if (href.startsWith('tel:')) {
          trackEvent('click_llamar', {
            phone_number: href.replace('tel:', ''),
            page_path: window.location.pathname
          });
        } else if (href.includes('g.page/r/') && href.includes('/review')) {
          trackEvent('click_resena_google', {
            source_page: window.location.pathname
          });
        } else if (href.includes('paypal.com')) {
          trackEvent('click_comprar_entrada', {
            link_text: text,
            page_path: window.location.pathname
          });
        } else if (href.endsWith('.pdf')) {
          trackEvent('descargar_carta_pdf', {
            file_url: href
          });
        }
      }

      // Categorías vistas en la Carta Digital
      const catBtn = e.target.closest('[data-filter], [data-mobile-open]');
      if (catBtn) {
        const cat = catBtn.dataset.filter || catBtn.dataset.mobileOpen;
        if (cat) {
          trackEvent('ver_categoria_carta', {
            categoria: cat,
            device_view: catBtn.dataset.mobileOpen ? 'mobile_index' : 'desktop_bar'
          });
        }
      }
    });
  });
})();
