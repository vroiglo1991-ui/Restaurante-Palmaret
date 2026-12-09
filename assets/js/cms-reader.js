/* ═══════════════════════════════════════════════════
   cms-reader.js — Restaurante El Palmaret
   Lee localStorage y sincronización en la nube.
   Gestiona pop-up de eventos, banner superior,
   plato del día semanal y enlace dinámico de carta PDF.
   Sin dependencias externas.
═══════════════════════════════════════════════════ */
(function () {
  const DATA_KEY    = 'palmaret_cms_data';
  const CLOUD_URL   = 'https://api.restful-api.dev/objects/ff808181a058d43f01a058dd45a70046';
  const POPUP_SEEN  = 'palmaret_popup_seen';

  const CMS_ICONS = {
    vino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8M12 15v7M5 3h14c0 4.418-3.134 8-7 8s-7-3.582-7-8z"/></svg>',
    gastronomia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2v20M21 15V2a3 3 0 00-3 3M6 2v20M3 2v6a3 3 0 003 3v11M6 2a3 3 0 013 3v3a3 3 0 01-3 3"/></svg>',
    fuego: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></svg>',
    musica: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM21 16a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    copas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8M12 11v11M20 4L12 11 4 4zM4 4h16"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    calendario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    trofeo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 01-2-2V5a2 2 0 012-2h2M18 9h2a2 2 0 002-2V5a2 2 0 00-2-2h-2M6 3h12v7a6 6 0 01-12 0V3zM9 21h6M12 16v5"/></svg>'
  };

  const EVENT_POPUP_I18N = {
    es: {
      badge: 'Sábado 12 Dic · 18:00h · Aforo limitado',
      title: 'Mayéutica · Homenaje a Robe',
      desc: 'Entrada anticipada 8€ con 2 consumiciones (cerveza o refresco). Online o en el propio restaurante.',
      btnText: 'Comprar entrada (8€)',
      moreText: 'Ver detalles del evento →',
      skipText: 'Me lo pienso'
    },
    en: {
      badge: 'Saturday Dec 12 · 6:00 PM · Limited capacity',
      title: 'Mayéutica · Tribute to Robe',
      desc: 'Advance ticket €8 including 2 drinks (beer or soft drink). Available online or at the restaurant.',
      btnText: 'Buy ticket (€8)',
      moreText: 'View full event details →',
      skipText: 'I\'ll think about it'
    },
    va: {
      badge: 'Dissabte 12 Des · 18:00h · Aforament limitat',
      title: 'Mayéutica · Homenatge a Robe',
      desc: 'Entrada anticipada 8€ amb 2 consumicions (cervesa o refresc). Online o en el mateix restaurant.',
      btnText: 'Comprar entrada (8€)',
      moreText: 'Veure detalls de l\'esdeveniment →',
      skipText: 'M\'ho pense'
    }
  };

  const DEFAULT_DATA = {
    popup: {
      active: true,
      icon: 'musica',
      poster: 'assets/img/evento-mayeutica.webp',
      title: 'Mayéutica · Homenaje a Robe',
      badge: 'Sábado 12 Dic · 18:00h · Aforo limitado',
      desc: 'Entrada anticipada 8€ con 2 consumiciones (cerveza o refresco). Online o en el propio restaurante.',
      btnText: 'Comprar entrada (8€)',
      link: 'https://www.paypal.com/ncp/payment/VL7HAJ45MTJPE',
      moreLink: 'eventos.html',
      delayMs: 7000,
      endDate: '2026-12-13T00:00:00',
      savedAt: 'mayeutica-2026-12-12-v3'
    },
    banner: {
      active: false,
      text: '',
      color: '#C9A84C',
      link: ''
    },
    cartaPdfUrl: 'https://drive.google.com/file/d/1QstsmnHnWevrnNsxWaRBqccFnpfxBM0V/view',
    platoDia: {
      active: false,
      days: {
        1: { active: true, title: 'Arroz al horno tradicional a leña', desc: 'Elaborado con costilla ibérica, morcilla de cebolla, panceta y garbanzos.', price: '14,50€', tag: 'A la leña · Tradición', nota: 'Disponible en servicio de mediodía', igLink: '' },
        2: { active: true, title: 'Arroz meloso de pato y setas a leña', desc: 'Elaborado con arroz bomba D.O. Valencia y leña de naranjo.', price: '14,50€', tag: 'A la leña', nota: 'Disponible en servicio de mediodía', igLink: '' },
        3: { active: true, title: 'Arroz negro con sepia y alcachofas', desc: 'Arroz bomba D.O. Valencia con tinta de calamar, sepia y alcachofas frescas.', price: '15,50€', tag: 'Arroz de autor', nota: 'Disponible en servicio de mediodía', igLink: '' },
        4: { active: true, title: 'Paella valenciana tradicional a leña', desc: 'Pollo de corral, conejo, bajoqueta, garrofó y romero fresco recién cortado.', price: '16,00€', tag: '100% Leña de naranjo', nota: 'Disponible en servicio de mediodía', igLink: '' },
        5: { active: true, title: 'Fideuà de marisco con sepia y gambas', desc: 'Fideo fino tostado con caldo concentrado de pescado de lonja y all i oli suave.', price: '15,00€', tag: 'Especialidad de lonja', nota: 'Disponible en servicio de mediodía', igLink: '' },
        6: { active: true, title: 'Arroz del señoret con marisco pelado', desc: 'Cigala, gambas y calamar listos para comer sin pelar.', price: '17,00€', tag: 'Fin de semana', nota: 'Disponible en servicio de mediodía', igLink: '' },
        0: { active: true, title: 'Paella especial de domingo a leña', desc: 'Edición limitada de domingo con los mejores ingredientes de la huerta.', price: '17,50€', tag: 'Especial domingo', nota: 'Disponible en servicio de mediodía', igLink: '' }
      },
      savedAt: ''
    }
  };

  /* ── Fusión profunda resistente a fallos ── */
  // Nota: el evento destacado en DEFAULT_DATA.popup tiene prioridad sobre
  // registros antiguos de pruebas en localStorage / api.restful-api.dev (como "Cata de vinos").
  function mergeWithDefaults(parsed) {
    if (!parsed || typeof parsed !== 'object') {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }

    const result = {
      ...DEFAULT_DATA,
      ...parsed,
      popup: JSON.parse(JSON.stringify(DEFAULT_DATA.popup)),
      banner: parsed.banner ? { ...DEFAULT_DATA.banner, ...parsed.banner } : JSON.parse(JSON.stringify(DEFAULT_DATA.banner)),
      cartaPdfUrl: (parsed.cartaPdfUrl && typeof parsed.cartaPdfUrl === 'string' && parsed.cartaPdfUrl.trim()) ? parsed.cartaPdfUrl.trim() : DEFAULT_DATA.cartaPdfUrl
    };

    const daysMerged = JSON.parse(JSON.stringify(DEFAULT_DATA.platoDia.days));
    if (parsed.platoDia && typeof parsed.platoDia === 'object') {
      if (parsed.platoDia.days && typeof parsed.platoDia.days === 'object') {
        Object.keys(DEFAULT_DATA.platoDia.days).forEach(dayKey => {
          const parsedDay = parsed.platoDia.days[dayKey] || parsed.platoDia.days[Number(dayKey)] || parsed.platoDia.days[String(dayKey)];
          if (parsedDay) {
            daysMerged[dayKey] = {
              ...DEFAULT_DATA.platoDia.days[dayKey],
              ...parsedDay
            };
          }
        });
      } else if (parsed.platoDia.title) {
        const todayIdx = new Date().getDay();
        daysMerged[todayIdx] = {
          active: parsed.platoDia.active === true,
          title: parsed.platoDia.title,
          desc: parsed.platoDia.desc || '',
          price: parsed.platoDia.price || '',
          tag: parsed.platoDia.tag || '',
          nota: parsed.platoDia.nota || '',
          igLink: parsed.platoDia.igLink || ''
        };
      }

      result.platoDia = {
        ...DEFAULT_DATA.platoDia,
        ...parsed.platoDia,
        active: parsed.platoDia.active === true,
        days: daysMerged
      };
    } else {
      result.platoDia = JSON.parse(JSON.stringify(DEFAULT_DATA.platoDia));
    }

    return result;
  }

  function getData() {
    try {
      const stored = localStorage.getItem(DATA_KEY);
      if (stored) {
        return mergeWithDefaults(JSON.parse(stored));
      }
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function isPopupExpired(popup) {
    if (!popup.endDate) return false;
    return new Date(popup.endDate) < new Date();
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── BANNER ── */
  function renderBanner(banner) {
    const el      = document.getElementById('cms-banner');
    const textEl  = document.getElementById('cms-banner-text');
    const closeEl = document.getElementById('cms-banner-close');
    if (!el) return;

    if (!banner || !banner.active || !banner.text || !banner.text.trim()) {
      el.classList.remove('visible');
      document.body.classList.remove('cms-banner-on');
      return;
    }

    el.style.background = banner.color || '#C9A84C';
    const hex = (banner.color || '#C9A84C').replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    el.style.color = luminance > 0.5 ? '#0f2540' : '#EDE8D5';

    if (banner.link) {
      textEl.innerHTML = `<a href="${escapeHtml(banner.link)}" target="_blank" rel="noopener">${escapeHtml(banner.text)}</a>`;
    } else {
      textEl.textContent = banner.text;
    }

    el.classList.add('visible');
    document.body.classList.add('cms-banner-on');

    if (closeEl) {
      closeEl.onclick = () => {
        el.style.animation = 'cmsBannerIn 0.3s ease reverse forwards';
        setTimeout(() => {
          el.classList.remove('visible');
          el.style.animation = '';
          document.body.classList.remove('cms-banner-on');
        }, 280);
      };
    }
  }

  /* ── POP-UP ── */
  let popupTimer = null;

  function renderPopup(popup) {
    const overlay = document.getElementById('cms-popup-overlay');
    if (!overlay) return;

    if (!popup || popup.active !== true || !popup.title || !popup.title.trim()) {
      overlay.classList.remove('visible');
      overlay.style.display = 'none';
      return;
    }
    if (isPopupExpired(popup)) {
      overlay.classList.remove('visible');
      overlay.style.display = 'none';
      return;
    }

    const seenKey = POPUP_SEEN + '_' + (popup.savedAt || '');
    if (!sessionStorage.getItem('palmaret_demo_mode')) {
      if (sessionStorage.getItem(seenKey)) return;
    }

    const closeBtn   = document.getElementById('cms-popup-close');
    const skipBtn    = document.getElementById('cms-popup-skip');
    const btn        = document.getElementById('cms-popup-btn');
    const moreBtn    = document.getElementById('cms-popup-more');
    const iconWrap   = document.getElementById('cms-popup-icon-wrap');
    const posterWrap = document.getElementById('cms-popup-poster-wrap');
    const posterImg  = document.getElementById('cms-popup-poster');

    // Traducción automática si es el evento destacado por defecto
    const lang = localStorage.getItem('palmaretLang') || 'es';
    const isDefaultMayeutica = popup.savedAt === 'mayeutica-2026-12-12-v3';
    const tr = isDefaultMayeutica ? (EVENT_POPUP_I18N[lang] || EVENT_POPUP_I18N.es) : null;

    if (posterWrap && posterImg && popup.poster) {
      posterImg.src = popup.poster;
      posterImg.alt = tr ? tr.title : (popup.title || 'Evento El Palmaret');
      posterWrap.style.display = 'block';
      if (iconWrap) iconWrap.style.display = 'none';
    } else {
      if (posterWrap) posterWrap.style.display = 'none';
      if (iconWrap) {
        iconWrap.style.display = 'flex';
        const iconKey = popup.icon || 'vino';
        iconWrap.innerHTML = CMS_ICONS[iconKey] || CMS_ICONS.vino;
      }
    }

    document.getElementById('cms-popup-title-el').textContent = tr ? tr.title : (popup.title || '');
    document.getElementById('cms-popup-badge').textContent    = tr ? tr.badge : (popup.badge || 'Evento especial');
    document.getElementById('cms-popup-desc').textContent     = tr ? tr.desc  : (popup.desc || '');
    btn.textContent = tr ? tr.btnText : (popup.btnText || 'RESERVAR PLAZA');
    if (skipBtn && tr) skipBtn.textContent = tr.skipText;

    if (moreBtn) {
      if (popup.moreLink) {
        moreBtn.href = popup.moreLink;
        moreBtn.textContent = tr ? tr.moreText : 'Ver detalles del evento →';
        moreBtn.style.display = 'block';
      } else {
        moreBtn.style.display = 'none';
      }
    }

    const formUrl = popup.link || 'eventos.html';
    btn.href = formUrl;

    function closePopup() {
      sessionStorage.setItem(seenKey, '1');
      overlay.classList.remove('visible');
      overlay.setAttribute('aria-hidden', 'true');
    }

    btn.onclick = function (e) {
      if (formUrl.includes('tally.so/r/')) {
        e.preventDefault();
        closePopup();
        openFormModal(formUrl);
      } else if (formUrl === '#reserva') {
        e.preventDefault();
        closePopup();
        const el = document.getElementById('reserva');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        // PayPal u otros enlaces externos: abre nativamente en nueva pestaña
        sessionStorage.setItem(seenKey, '1');
        overlay.classList.remove('visible');
        overlay.setAttribute('aria-hidden', 'true');
      }
    };

    const delay = typeof popup.delayMs === 'number' ? popup.delayMs : 7000;
    clearTimeout(popupTimer);
    overlay.style.removeProperty('display');
    popupTimer = setTimeout(() => {
      if (!sessionStorage.getItem(seenKey) || sessionStorage.getItem('palmaret_demo_mode')) {
        overlay.classList.add('visible');
        overlay.removeAttribute('aria-hidden');
        overlay.focus();
      }
    }, delay);

    if (closeBtn) closeBtn.onclick = closePopup;
    if (skipBtn) {
      skipBtn.onclick = closePopup;
      skipBtn.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') closePopup(); };
    }
    overlay.onclick = e => { if (e.target === overlay) closePopup(); };
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('visible')) closePopup();
    });
  }

  /* ── MODAL FORMULARIO DIRECTO (TALLY / EMBED) ── */
  function openFormModal(url) {
    const modal    = document.getElementById('cms-form-modal');
    const iframe   = document.getElementById('cms-form-iframe');
    const closeBtn = document.getElementById('cms-form-close');
    if (!modal || !iframe) { window.open(url, '_blank'); return; }

    let embedUrl = url;
    if (url.includes('tally.so/r/')) {
      embedUrl = url.replace('tally.so/r/', 'tally.so/embed/') + '?alignLeft=1&hideTitle=1&transparentBackground=1';
    }
    iframe.src = embedUrl;
    modal.classList.add('visible');
    modal.removeAttribute('aria-hidden');

    function closeForm() {
      modal.classList.remove('visible');
      modal.setAttribute('aria-hidden', 'true');
      iframe.src = 'about:blank';
    }

    if (closeBtn) closeBtn.onclick = closeForm;
    modal.onclick = function (e) { if (e.target === modal) closeForm(); };
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('visible')) closeForm();
    });
  }

  /* ── EL PLATO DEL DÍA (MENÚ SEMANAL AUTOMATIZADO) ── */
  function renderPlatoDia(plato) {
    const section = document.getElementById('cms-plato-dia-section');
    if (!section) return;

    if (!plato || plato.active !== true) {
      section.style.display = 'none';
      return;
    }

    const hoyIndex = new Date().getDay();
    let diaData = null;
    if (plato.days && (plato.days[hoyIndex] !== undefined || plato.days[String(hoyIndex)] !== undefined)) {
      diaData = plato.days[hoyIndex] || plato.days[String(hoyIndex)];
    } else if (DEFAULT_DATA.platoDia.days && DEFAULT_DATA.platoDia.days[hoyIndex]) {
      diaData = DEFAULT_DATA.platoDia.days[hoyIndex];
    } else if (plato.title) {
      diaData = plato;
    }

    if (!diaData || diaData.active === false || !diaData.title || !diaData.title.trim()) {
      section.style.display = 'none';
      return;
    }

    const NOMBRES_DIAS = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];
    const diaTexto = NOMBRES_DIAS[hoyIndex] || 'HOY';

    let fechaTexto = diaTexto;
    try {
      const fechaActual = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
      fechaTexto = `${diaTexto} · ${fechaActual.toUpperCase()}`;
    } catch (e) {}

    const eyebrowEl = document.getElementById('cms-plato-eyebrow');
    if (eyebrowEl) eyebrowEl.textContent = `EL PLATO DEL DÍA · ${fechaTexto}`;

    const titleEl = document.getElementById('cms-plato-title');
    if (titleEl) titleEl.textContent = diaData.title || '';

    const descEl = document.getElementById('cms-plato-desc');
    if (descEl) {
      if (diaData.desc && diaData.desc.trim()) {
        descEl.textContent = diaData.desc.trim();
        descEl.style.display = 'block';
      } else {
        descEl.textContent = '';
        descEl.style.display = 'none';
      }
    }

    const tagEl = document.getElementById('cms-plato-tag');
    if (tagEl) {
      tagEl.textContent = (diaData.tag && diaData.tag.trim()) ? diaData.tag.trim() : 'Especialidad de la casa';
      tagEl.style.display = 'block';
    }

    const metaEl = document.getElementById('cms-plato-meta');
    if (metaEl) {
      if (diaData.nota && diaData.nota.trim()) {
        metaEl.textContent = diaData.nota.trim();
        metaEl.style.display = 'block';
      } else {
        metaEl.textContent = '';
        metaEl.style.display = 'none';
      }
    }

    const priceEl = document.getElementById('cms-plato-price');
    if (priceEl) {
      if (diaData.price && diaData.price.trim()) {
        priceEl.innerHTML = `${escapeHtml(diaData.price.trim())} <small>/ ración</small>`;
        priceEl.style.display = 'block';
      } else {
        priceEl.style.display = 'none';
      }
    }

    const igBtn = document.getElementById('cms-plato-ig-btn');
    if (igBtn) {
      if (diaData.igLink && diaData.igLink.trim()) {
        igBtn.href = diaData.igLink.trim();
        igBtn.style.display = 'inline-flex';
      } else {
        igBtn.style.display = 'none';
      }
    }

    section.style.display = 'block';
  }

  /* ── CARTA PDF ── */
  function renderCartaPdf(url) {
    if (!url) return;
    let viewUrl = url.trim();
    let previewUrl = viewUrl;
    const m = viewUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (m && m[1]) {
      viewUrl = `https://drive.google.com/file/d/${m[1]}/view`;
      previewUrl = `https://drive.google.com/file/d/${m[1]}/preview`;
    }
    const dlBtn = document.querySelector('.pdf-modal-download');
    if (dlBtn) dlBtn.href = viewUrl;
    const fsBtn = document.querySelector('.pdf-modal-fullscreen');
    if (fsBtn) fsBtn.href = viewUrl;
    const frame = document.getElementById('pdfFrame');
    if (frame && frame.src && frame.src !== 'about:blank' && frame.dataset.currentPdf !== previewUrl) {
      frame.dataset.currentPdf = previewUrl;
      frame.src = previewUrl;
    }
  }

  /* ── MODO DEMOSTRACIÓN PRIVADO (?demo=cms) ── */
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('demo')) {
    if (urlParams.get('demo') === 'off') {
      sessionStorage.removeItem('palmaret_demo_mode');
    } else {
      sessionStorage.setItem('palmaret_demo_mode', 'true');
    }
  }
  const isDemoMode = sessionStorage.getItem('palmaret_demo_mode') === 'true';

  function getEffectiveData(data) {
    if (!isDemoMode) return data;

    const demoData = JSON.parse(JSON.stringify(data));

    if (!demoData.platoDia || !demoData.platoDia.active) {
      demoData.platoDia = { active: true, days: DEFAULT_DATA.platoDia.days };
    }

    if (!demoData.popup || !demoData.popup.active || !demoData.popup.title) {
      demoData.popup = {
        active: true,
        icon: 'vino',
        title: 'Cata Maridaje & Menú de Autor',
        badge: 'Sábado 14 Sep · 20:30h',
        desc: 'Menú especial de 5 tiempos maridado con vinos de la tierra. Plazas muy limitadas.',
        btnText: 'RESERVAR PLAZA',
        link: '#reserva',
        endDate: ''
      };
    }

    if (!demoData.banner || !demoData.banner.active || !demoData.banner.text) {
      demoData.banner = {
        active: true,
        color: '#C9A84C',
        text: '✨ Jornadas del Arroz a la Leña este fin de semana · ¡Reserva tu mesa con antelación!',
        link: '#reserva'
      };
    }

    return demoData;
  }

  function renderDemoBadge() {
    if (!isDemoMode || document.getElementById('demo-pill-badge')) return;
    const badge = document.createElement('div');
    badge.id = 'demo-pill-badge';
    badge.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:99999;background:rgba(15,37,64,0.95);border:1px solid #C9A84C;color:#EDE8D5;padding:8px 16px;border-radius:30px;font-family:sans-serif;font-size:12px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 30px rgba(0,0,0,0.6);backdrop-filter:blur(10px);letter-spacing:0.04em;';
    badge.innerHTML = '<span style="width:8px;height:8px;border-radius:50%;background:#4CAF7D;box-shadow:0 0 8px #4CAF7D;display:inline-block;"></span><span><strong>Modo Demo Privado</strong></span><a href="?demo=off" style="color:#C9A84C;text-decoration:none;font-weight:700;margin-left:6px;padding:2px 8px;background:rgba(201,168,76,0.18);border-radius:4px;" title="Salir del modo demo">✕ Salir</a>';
    document.body.appendChild(badge);
  }

  function init(data) {
    if (!data) return;
    const effective = getEffectiveData(data);
    renderBanner(effective.banner);
    renderPlatoDia(effective.platoDia);
    renderPopup(effective.popup);
    renderCartaPdf(effective.cartaPdfUrl);
    renderDemoBadge();
  }

  document.addEventListener('DOMContentLoaded', () => {
    init(getData());

    // Scroll rápido y suave (con salto directo a los botones de reserva)
    function fastScrollTo(targetY, duration = 380) {
      const startY = window.pageYOffset;
      const diff = targetY - startY;
      if (Math.abs(diff) < 4) return;
      const root = document.documentElement;
      const prevBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      const startTime = performance.now();

      function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        // Ease-out cúbico: arranque enérgico y frenada limpia
        const eased = 1 - Math.pow(1 - t, 3);
        window.scrollTo(0, Math.round(startY + diff * eased));
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          root.style.scrollBehavior = prevBehavior;
        }
      }
      requestAnimationFrame(step);
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#' || targetId.length < 2) return;

        const isReserva = targetId === '#reserva' || targetId === '#reservationSection';
        const reservationButtons = isReserva ? document.getElementById('reservationSection') : null;
        const targetEl = reservationButtons || document.querySelector(targetId);

        if (targetEl) {
          e.preventDefault();
          const navMenu = document.getElementById('navMenu');
          const hamburger = document.getElementById('hamburger');
          const navEl = document.getElementById('nav');
          if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger?.classList.remove('active');
            navEl?.classList.remove('menu-open');
            hamburger?.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
          }

          const navHeight = navEl ? navEl.offsetHeight : 80;
          const rect = targetEl.getBoundingClientRect();
          let offsetPosition;

          if (reservationButtons) {
            // Centra los botones de WhatsApp / Reserva online en pantalla
            const idealCenter = rect.top + window.pageYOffset - Math.max(navHeight + 16, (window.innerHeight - rect.height) / 2);
            offsetPosition = Math.max(0, idealCenter);
            reservationButtons.classList.remove('rs-focus-pulse');
            void reservationButtons.offsetWidth;
            reservationButtons.classList.add('rs-focus-pulse');
            setTimeout(() => reservationButtons.classList.remove('rs-focus-pulse'), 1100);
          } else {
            offsetPosition = Math.max(0, rect.top + window.pageYOffset - (navHeight + 10));
          }

          fastScrollTo(offsetPosition, isReserva ? 380 : 480);
        }
      });
    });
  });
})();
