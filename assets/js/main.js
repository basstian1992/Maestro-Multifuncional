/**
 * MAESTRO FUNCIONAL - IVÁN ALARCÓN ATENAS
 * maestromultifuncional.cl - Script Principal e Interacciones
 * Soporte Modo Claro (Predeterminado) & Modo Oscuro
 */

// 1. Control de Tema (Modo Claro predeterminado con opción de Modo Oscuro)
(function initTheme() {
  const savedTheme = localStorage.getItem('maestro_theme') || 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle Button
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('maestro_theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('maestro_theme', 'dark');
      }
    });
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
      const isExpanded = navMenu.classList.contains('mobile-open');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close when clicking outside or on a link
    document.querySelectorAll('.nav-link, .dropdown-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-open');
      });
    });
  }

  // 3. Header shadow on scroll
  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // 4. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 5. Galería con Filtros por Categoría
  const filterBtns = document.querySelectorAll('.gallery-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter') || 'all';

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 6. Lightbox Modal
  const modalOverlay = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');

  if (modalOverlay && modalImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const thumb = item.querySelector('.gallery-thumb');
        const title = item.querySelector('.gallery-item-title')?.textContent || 'Trabajo Realizado';
        if (thumb) {
          modalImg.src = thumb.src;
          modalImg.alt = thumb.alt;
          if (modalTitle) modalTitle.textContent = title;
          modalOverlay.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const closeModal = () => {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    modalClose?.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 7. Cotizador Express Interactivo -> WhatsApp Generator
  const quoteForm = document.getElementById('interactiveQuoteForm');
  if (quoteForm) {
    const serviceCards = quoteForm.querySelectorAll('.service-radio-card');
    const serviceInput = quoteForm.querySelector('#selectedService');
    const clientName = quoteForm.querySelector('#clientName');
    const clientLocation = quoteForm.querySelector('#clientLocation');
    const clientDetails = quoteForm.querySelector('#clientDetails');
    const clientUrgency = quoteForm.querySelector('#clientUrgency');
    const previewBox = document.getElementById('quotePreviewText');
    const sendBtn = document.getElementById('sendWhatsAppQuote');

    serviceCards.forEach(card => {
      card.addEventListener('click', () => {
        serviceCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const val = card.getAttribute('data-value') || '';
        if (serviceInput) serviceInput.value = val;
        updatePreview();
      });
    });

    const updatePreview = () => {
      const srv = serviceInput ? serviceInput.value : 'Servicio general';
      const nom = clientName && clientName.value.trim() ? clientName.value.trim() : '[Tu Nombre]';
      const loc = clientLocation && clientLocation.value ? clientLocation.value : '[Comuna o Sector]';
      const det = clientDetails && clientDetails.value.trim() ? clientDetails.value.trim() : '[Descripción / Medidas]';
      const urg = clientUrgency && clientUrgency.value ? clientUrgency.value : 'Dentro de los próximos días';

      const preview = `Hola Iván, te contacto desde maestromultifuncional.cl para solicitar presupuesto:\n` +
        `• Servicio: ${srv}\n` +
        `• Ubicación: ${loc}\n` +
        `• Cliente: ${nom}\n` +
        `• Detalles del trabajo: ${det}\n` +
        `• Plazo requerido: ${urg}\n\n` +
        `¿Podrías indicarme disponibilidad o coordinar visita técnica? Gracias.`;

      if (previewBox) {
        previewBox.textContent = preview;
      }
      return preview;
    };

    [clientName, clientLocation, clientDetails, clientUrgency].forEach(el => {
      el?.addEventListener('input', updatePreview);
      el?.addEventListener('change', updatePreview);
    });

    updatePreview();

    sendBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      const message = updatePreview();
      const phone = '56975724777';
      const encodedMsg = encodeURIComponent(message);
      const waUrl = `https://wa.me/${phone}?text=${encodedMsg}`;
      window.open(waUrl, '_blank');
    });
  }
});
