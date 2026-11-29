(function () {
  const root = document.documentElement;
  const THEME_KEY = 'debora_theme_pref';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      const icon = btn.querySelector('[data-theme-icon]');
      if (icon) {
        icon.textContent = theme === 'light' ? '🌙' : '☀️';
      }
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active Navigation Scroll Spy
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Project Category Filtering
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-project-cat]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-project-cat');
        if (filter === 'all' || cat === filter) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // Case Study Modal
  const modal = document.getElementById('case-study-modal');
  const modalBody = document.getElementById('case-study-body');
  const modalClose = document.getElementById('case-study-close');

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-case');
      const tpl = document.getElementById('tpl-case-' + id);
      if (modal && modalBody && tpl) {
        modalBody.innerHTML = tpl.innerHTML;
        if (typeof modal.showModal === 'function') {
          modal.showModal();
        } else {
          modal.setAttribute('open', '');
        }
      }
    });
  });

  if (modal && modalClose) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      const rect = modal.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.bottom &&
        rect.left <= e.clientX &&
        e.clientX <= rect.right;
      if (!inside) modal.close();
    });
  }

  // Preselect service in Contact Form when clicking service CTA
  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-select-service') || '0');
      const select = document.getElementById('contact-project-type');
      if (select && select.options[idx]) {
        select.selectedIndex = idx;
      }
    });
  });

  // Copy email helper
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = '✓ Copié !';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2200);
      } catch (_) {}
    });
  }

  // Contact Form: Email AJAX (FormSubmit) + Direct WhatsApp Prefill
  const form = document.getElementById('contact-form');
  const waSendBtn = document.getElementById('send-whatsapp-btn');
  const statusBox = document.getElementById('form-status');

  function getFormPayload() {
    if (!form) return null;
    const fd = new FormData(form);
    return {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      projectType: String(fd.get('projectType') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };
  }

  if (waSendBtn && form) {
    waSendBtn.addEventListener('click', () => {
      const p = getFormPayload();
      const lang = root.getAttribute('lang') || 'fr';
      const lines =
        lang === 'en'
          ? [
              'Hello Débora,',
              p.name ? `Name / Company: ${p.name}` : '',
              p.email ? `Email: ${p.email}` : '',
              p.projectType ? `Service: ${p.projectType}` : '',
              p.message ? `Project details: ${p.message}` : 'I would like to discuss a freelance project with you.',
            ]
          : [
              'Bonjour Débora,',
              p.name ? `Nom / Entreprise : ${p.name}` : '',
              p.email ? `E-mail : ${p.email}` : '',
              p.projectType ? `Besoin : ${p.projectType}` : '',
              p.message ? `Détails du projet : ${p.message}` : 'J’aimerais discuter d’un projet freelance avec vous.',
            ];
      const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
      window.open(`https://wa.me/237695199134?text=${text}`, '_blank', 'noopener');
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const origLabel = submitBtn ? submitBtn.textContent : '';
      const sendingLabel = form.getAttribute('data-sending') || '...';
      const successLabel = form.getAttribute('data-success') || 'OK';
      const p = getFormPayload();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = sendingLabel;
      }

      let delivered = false;
      try {
        const res = await fetch('https://formsubmit.co/ajax/deboraprincesse237@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: p.name,
            email: p.email,
            phone: p.phone || 'Non renseigné',
            project_type: p.projectType,
            message: p.message,
            _subject: `[Portfolio Freelance] Nouvelle demande de ${p.name}`,
            _template: 'table',
          }),
        });
        if (res.ok) {
          const json = await res.json().catch(() => ({}));
          delivered = json.success === 'true' || json.success === true || res.status === 200;
        }
      } catch (_) {
        delivered = false;
      }

      if (!delivered) {
        const subject = encodeURIComponent(`[Projet Freelance] ${p.projectType} — ${p.name}`);
        const body = encodeURIComponent(
          `Nom / Entreprise : ${p.name}\nE-mail : ${p.email}\nTéléphone / WhatsApp : ${p.phone || '-'}\nBesoin : ${p.projectType}\n\nMessage :\n${p.message}`
        );
        window.location.href = `mailto:deboraprincesse237@gmail.com?subject=${subject}&body=${body}`;
      }

      if (statusBox) {
        statusBox.textContent = successLabel;
        statusBox.classList.add('visible');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
      if (delivered) {
        form.reset();
      }
    });
  }
})();
