import { SITE_CONFIG, PORTFOLIO_DATA } from '../data/portfolioData.mjs';
import {
  escapeHtml,
  buildHeadHtml,
  buildPortfolioJsonLd,
} from './seoSchema.mjs';

export function renderPortfolioPage(lang) {
  const d = PORTFOLIO_DATA[lang];
  const isEn = lang === 'en';
  const assetPrefix = isEn ? '../' : './';
  const portraitSrc = `${assetPrefix}${SITE_CONFIG.portraitImage}`;
  const waHref = isEn
    ? SITE_CONFIG.whatsappPrimaryUrlEn
    : SITE_CONFIG.whatsappPrimaryUrl;

  const head = buildHeadHtml({
    lang,
    title: d.meta.title,
    description: d.meta.description,
    canonicalPath: isEn ? '/en/' : '/',
    altFrPath: '/',
    altEnPath: '/en/',
    assetPrefix,
    cssFile: 'portfolio.css',
    jsonLd: buildPortfolioJsonLd(lang),
  });

  const statsHtml = d.hero.stats
    .map(
      (s) => `
        <div class="stat-box">
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>`
    )
    .join('');

  const floatingBadgesHtml = d.hero.floatingBadges
    .map((b) => `<span class="floating-badge">${escapeHtml(b)}</span>`)
    .join('');

  const aboutParagraphsHtml = d.about.paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const passionsHtml = d.about.passions
    .map((p) => `<span class="tag">${escapeHtml(p)}</span>`)
    .join('');

  const strengthsHtml = d.about.strengths
    .map(
      (s) => `
        <article class="strength-card">
          <div class="strength-icon" aria-hidden="true">${s.icon}</div>
          <div>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.desc)}</p>
          </div>
        </article>`
    )
    .join('');

  const servicesHtml = d.services.items
    .map(
      (srv, idx) => `
        <article class="service-card">
          <div>
            <span class="service-badge">${escapeHtml(srv.badge)}</span>
            <h3>${escapeHtml(srv.title)}</h3>
            <p>${escapeHtml(srv.desc)}</p>
            <ul class="deliverables">
              ${srv.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <a href="#contact" class="btn btn-secondary btn-sm" data-select-service="${idx}">
              ${isEn ? 'Request a Quote →' : 'Demander un devis →'}
            </a>
          </div>
        </article>`
    )
    .join('');

  const processHtml = d.services.process
    .map(
      (p) => `
        <div class="process-step">
          <div class="step-num">${escapeHtml(p.step)}</div>
          <h4>${escapeHtml(p.title)}</h4>
          <p>${escapeHtml(p.desc)}</p>
        </div>`
    )
    .join('');

  const skillsHtml = d.skills.categories
    .map(
      (cat) => `
        <article class="skill-cat">
          <h3>${escapeHtml(cat.title)}</h3>
          <div class="skill-pills">
            ${cat.items.map((it) => `<span class="skill-pill">${escapeHtml(it)}</span>`).join('')}
          </div>
        </article>`
    )
    .join('');

  const langBarsHtml = d.skills.languages
    .map(
      (l) => `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.9rem;font-weight:700;">
            <span>${escapeHtml(l.name)}</span>
            <span style="color:var(--text-muted);font-weight:600;font-size:0.82rem;">${escapeHtml(l.level)}</span>
          </div>
          <div class="lang-bar-track" role="progressbar" aria-valuenow="${l.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(l.name)}">
            <div class="lang-bar-fill" style="width:${l.pct}%"></div>
          </div>
        </div>`
    )
    .join('');

  const filterButtonsHtml = d.projects.filters
    .map(
      (f, i) => `
        <button type="button" class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${f.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">
          ${escapeHtml(f.label)}
        </button>`
    )
    .join('');

  const projectsHtml = d.projects.items
    .map(
      (p) => `
        <article class="project-card" data-project-cat="${p.category}">
          <div class="project-thumb">
            <img src="${p.image.startsWith('..') ? p.image : assetPrefix + p.image}" alt="${escapeHtml(p.title)} — ${escapeHtml(p.subtitle)}" width="1200" height="750" loading="lazy" />
          </div>
          <div class="project-body">
            <div>
              <h3>${escapeHtml(p.title)}</h3>
              <div class="project-sub">${escapeHtml(p.subtitle)}</div>
              <p class="project-desc">${escapeHtml(p.solution)}</p>
              <div class="stack-list">
                ${p.stack.map((st) => `<span class="stack-chip">${escapeHtml(st)}</span>`).join('')}
              </div>
            </div>
            <div class="project-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-case="${p.id}">
                📋 ${escapeHtml(d.projects.viewDetails)}
              </button>
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                💻 ${escapeHtml(d.projects.viewCode)}
              </a>
              ${
                p.demoUrl
                  ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
                      🌐 ${escapeHtml(p.demoLabel || d.projects.viewDemo)}
                    </a>`
                  : ''
              }
            </div>
          </div>
          <template id="tpl-case-${p.id}">
            <div style="margin-bottom:16px;border-radius:14px;overflow:hidden;border:1px solid var(--border-subtle);">
              <img src="${p.image.startsWith('..') ? p.image : assetPrefix + p.image}" alt="${escapeHtml(p.title)}" width="1200" height="750" style="width:100%;height:auto;" />
            </div>
            <h3 style="font-size:1.4rem;font-weight:800;">${escapeHtml(p.title)}</h3>
            <p style="color:var(--accent-blue);font-weight:700;margin-top:4px;">${escapeHtml(p.subtitle)}</p>
            <div style="display:grid;gap:14px;margin-top:18px;">
              <div style="padding:14px 16px;border-radius:12px;background:var(--bg-card);border:1px solid var(--border-subtle);">
                <strong style="font-size:0.85rem;text-transform:uppercase;color:var(--accent-gold);">${isEn ? 'The Challenge' : 'Le Problème Métier'}</strong>
                <p style="margin-top:6px;font-size:0.93rem;color:var(--text-secondary);">${escapeHtml(p.problem)}</p>
              </div>
              <div style="padding:14px 16px;border-radius:12px;background:var(--bg-card);border:1px solid var(--border-subtle);">
                <strong style="font-size:0.85rem;text-transform:uppercase;color:var(--accent-emerald);">${isEn ? 'Architecture & Solution' : 'Solution & Architecture'}</strong>
                <p style="margin-top:6px;font-size:0.93rem;color:var(--text-secondary);">${escapeHtml(p.solution)}</p>
                <ul style="margin-top:10px;padding-left:18px;font-size:0.9rem;color:var(--text-secondary);display:grid;gap:6px;">
                  ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="stack-list" style="margin-top:16px;">
              ${p.stack.map((st) => `<span class="stack-chip">${escapeHtml(st)}</span>`).join('')}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:22px;">
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                💻 ${escapeHtml(d.projects.viewCode)}
              </a>
              ${
                p.demoUrl
                  ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
                      🌐 ${escapeHtml(p.demoLabel || d.projects.viewDemo)}
                    </a>`
                  : ''
              }
            </div>
          </template>
        </article>`
    )
    .join('');

  const experiencesHtml = d.journey.experiences
    .map(
      (ex) => `
        <article class="timeline-card">
          <span class="timeline-period">${escapeHtml(ex.period)}</span>
          <h4>${escapeHtml(ex.role)}</h4>
          <div class="timeline-org">${escapeHtml(ex.org)}</div>
          <ul>
            ${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </article>`
    )
    .join('');

  const educationHtml = d.journey.education
    .map(
      (ed) => `
        <article class="timeline-card">
          <span class="timeline-period">${escapeHtml(ed.period)}</span>
          <h4>${escapeHtml(ed.degree)}</h4>
          <div class="timeline-org">${escapeHtml(ed.school)}</div>
          <p style="margin-top:10px;font-size:0.9rem;color:var(--text-secondary);">${escapeHtml(ed.desc)}</p>
        </article>`
    )
    .join('');

  const faqHtml = d.faq.items
    .map(
      (item, idx) => `
        <details class="faq-item"${idx === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
    )
    .join('');

  const projectOptionsHtml = d.contact.projectTypes
    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}" data-theme="dark">
<head>${head}
</head>
<body>
  <a class="skip-link" href="#main-content">${isEn ? 'Skip to main content' : 'Aller au contenu principal'}</a>
  <div class="bg-mesh" aria-hidden="true"></div>

  <header class="site-header">
    <div class="container header-inner">
      <a href="${d.homeHref}" class="brand" aria-label="Akwa Tchio Débora Princesse">
        <span class="brand-mark">D<span>A</span></span>
        <span>Débora Akwa</span>
      </a>

      <nav aria-label="${isEn ? 'Primary Navigation' : 'Navigation principale'}">
        <ul class="nav-links">
          <li><a href="#about">${escapeHtml(d.nav.about)}</a></li>
          <li><a href="#services">${escapeHtml(d.nav.services)}</a></li>
          <li><a href="#skills">${escapeHtml(d.nav.skills)}</a></li>
          <li><a href="#projects">${escapeHtml(d.nav.projects)}</a></li>
          <li><a href="#journey">${escapeHtml(d.nav.journey)}</a></li>
          <li><a href="#faq">${escapeHtml(d.nav.faq)}</a></li>
          <li><a href="${d.cvHref}">${escapeHtml(d.nav.cv)}</a></li>
          <li><a href="#contact">${escapeHtml(d.nav.contact)}</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="${d.altHomeHref}" class="lang-btn" title="${isEn ? 'Version Française' : 'English Version'}" hreflang="${d.altLang}">
          🌐 ${escapeHtml(d.altLangLabel)}
        </a>
        <button type="button" id="theme-toggle" class="icon-btn" aria-label="${escapeHtml(d.nav.themeToggleLabel)}" aria-pressed="false">
          <span data-theme-icon aria-hidden="true">☀️</span>
        </button>
        <a href="#contact" class="btn btn-primary btn-sm btn-hire-desktop">${escapeHtml(d.nav.hireMe)}</a>
        <button type="button" id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="mobile-nav">
          ☰
        </button>
      </div>
    </div>

    <div id="mobile-nav" class="mobile-nav">
      <ul>
        <li><a href="#about">${escapeHtml(d.nav.about)}</a></li>
        <li><a href="#services">${escapeHtml(d.nav.services)}</a></li>
        <li><a href="#skills">${escapeHtml(d.nav.skills)}</a></li>
        <li><a href="#projects">${escapeHtml(d.nav.projects)}</a></li>
        <li><a href="#journey">${escapeHtml(d.nav.journey)}</a></li>
        <li><a href="#faq">${escapeHtml(d.nav.faq)}</a></li>
        <li><a href="${d.cvHref}">📄 ${escapeHtml(d.nav.cv)}</a></li>
        <li><a href="#contact">${escapeHtml(d.nav.contact)}</a></li>
      </ul>
      <a href="#contact" class="btn btn-primary" style="width:100%;">${escapeHtml(d.nav.hireMe)}</a>
    </div>
  </header>

  <main id="main-content">
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="availability-pill">
              <span class="pulse-dot" aria-hidden="true"></span>
              <span>${escapeHtml(d.hero.availability)}</span>
            </div>
            <p class="hero-greeting">${escapeHtml(d.hero.greeting)}</p>
            <h1>
              ${escapeHtml(d.hero.fullName)}
              <span class="hero-role">${escapeHtml(d.hero.role)} ${escapeHtml(d.hero.roleHighlight)}</span>
            </h1>
            <p class="hero-subtitle">${escapeHtml(d.hero.subtitle)}</p>
            <blockquote class="hero-quote">${escapeHtml(d.hero.quote)}</blockquote>
            <div class="hero-ctas">
              <a href="#contact" class="btn btn-primary">🚀 ${escapeHtml(d.hero.ctaPrimary)}</a>
              <a href="#projects" class="btn btn-secondary">💼 ${escapeHtml(d.hero.ctaProjects)}</a>
              <a href="${d.cvHref}" class="btn btn-gold">📄 ${escapeHtml(d.hero.ctaCv)}</a>
            </div>
          </div>

          <div class="hero-visual">
            <div class="portrait-card">
              <img
                src="${portraitSrc}"
                alt="Portrait professionnel de Akwa Tchio Débora Princesse — Développeuse Web Full-Stack à Yaoundé, Cameroun"
                width="800"
                height="800"
                fetchpriority="high"
              />
            </div>
            <div class="floating-badges">
              ${floatingBadgesHtml}
            </div>
          </div>
        </div>

        <div class="stats-strip">
          ${statsHtml}
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.about.eyebrow)}</span>
          <h2>${escapeHtml(d.about.title)}</h2>
        </div>

        <div class="about-grid">
          <div class="about-story">
            <p class="lead">${escapeHtml(d.about.lead)}</p>
            ${aboutParagraphsHtml}
            <h3 style="margin-top:26px;font-size:1rem;font-weight:800;">${escapeHtml(d.about.passionsTitle)}</h3>
            <div class="passion-tags">
              ${passionsHtml}
            </div>
            <div style="margin-top:26px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="${d.cvPdfHref}" download class="btn btn-primary btn-sm">⬇ ${isEn ? 'Download PDF Resume' : 'Télécharger mon CV (PDF)'}</a>
              <a href="${SITE_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">in LinkedIn</a>
              <a href="${SITE_CONFIG.githubProfileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub (@DeboraQueen237)</a>
            </div>
          </div>

          <div>
            <h3 style="font-size:1.1rem;font-weight:800;margin-bottom:16px;">${escapeHtml(d.about.strengthsTitle)}</h3>
            <div class="strengths-list">
              ${strengthsHtml}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Freelance Services -->
    <section id="services" class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.services.eyebrow)}</span>
          <h2>${escapeHtml(d.services.title)}</h2>
          <p>${escapeHtml(d.services.subtitle)}</p>
        </div>

        <div class="services-grid">
          ${servicesHtml}
        </div>

        <div class="process-wrap">
          <h3 style="font-size:1.2rem;font-weight:800;">${escapeHtml(d.services.processTitle)}</h3>
          <div class="process-grid">
            ${processHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section id="skills" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.skills.eyebrow)}</span>
          <h2>${escapeHtml(d.skills.title)}</h2>
          <p>${escapeHtml(d.skills.subtitle)}</p>
        </div>

        <div class="skills-grid">
          ${skillsHtml}
          <article class="skill-cat">
            <h3>${escapeHtml(d.skills.languagesTitle)}</h3>
            <div class="lang-bars">
              ${langBarsHtml}
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.projects.eyebrow)}</span>
          <h2>${escapeHtml(d.projects.title)}</h2>
          <p>${escapeHtml(d.projects.subtitle)}</p>
        </div>

        <div class="filter-bar" role="toolbar" aria-label="${isEn ? 'Filter projects' : 'Filtrer les projets'}">
          ${filterButtonsHtml}
        </div>

        <div class="projects-grid">
          ${projectsHtml}
        </div>

        <div style="text-align:center;margin-top:40px;">
          <a href="${SITE_CONFIG.githubProfileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            🔗 ${escapeHtml(d.projects.githubCta)} →
          </a>
        </div>
      </div>
    </section>

    <!-- Journey: Experience & Education -->
    <section id="journey" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.journey.eyebrow)}</span>
          <h2>${escapeHtml(d.journey.title)}</h2>
        </div>

        <div class="journey-grid">
          <div>
            <h3 style="font-size:1.2rem;font-weight:800;margin-bottom:18px;">💼 ${escapeHtml(d.journey.experienceTitle)}</h3>
            <div class="timeline">
              ${experiencesHtml}
            </div>
          </div>

          <div>
            <h3 style="font-size:1.2rem;font-weight:800;margin-bottom:18px;">🎓 ${escapeHtml(d.journey.educationTitle)}</h3>
            <div class="timeline">
              ${educationHtml}
            </div>
            <div class="timeline-card" style="margin-top:18px;border-color:rgba(245,158,11,0.35);">
              <h4 style="font-size:1.05rem;">📄 ${isEn ? 'Looking for my printable A4 CV?' : 'Besoin de mon CV complet au format A4 ?'}</h4>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin:8px 0 14px;">
                ${isEn ? 'Consult the interactive web version or download the ATS-optimized PDF directly.' : 'Consultez la version interactive en ligne ou téléchargez directement le fichier PDF prêt à imprimer.'}
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <a href="${d.cvHref}" class="btn btn-gold btn-sm">${isEn ? 'Open Web CV' : 'Ouvrir le CV Web'}</a>
                <a href="${d.cvPdfHref}" download class="btn btn-primary btn-sm">⬇ PDF (${lang.toUpperCase()})</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.faq.eyebrow)}</span>
          <h2>${escapeHtml(d.faq.title)}</h2>
        </div>
        <div class="faq-list">
          ${faqHtml}
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${escapeHtml(d.contact.eyebrow)}</span>
          <h2>${escapeHtml(d.contact.title)}</h2>
          <p>${escapeHtml(d.contact.subtitle)}</p>
        </div>

        <div class="contact-grid">
          <div class="contact-form-card">
            <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:20px;">✉️ ${escapeHtml(d.contact.formTitle)}</h3>
            <form
              id="contact-form"
              action="https://formsubmit.co/${SITE_CONFIG.email}"
              method="POST"
              data-sending="${escapeHtml(d.contact.sendingText)}"
              data-success="${escapeHtml(d.contact.successText)}"
            >
              <div class="form-grid">
                <div class="field">
                  <label for="contact-name">${escapeHtml(d.contact.nameLabel)} *</label>
                  <input id="contact-name" name="name" type="text" required placeholder="${escapeHtml(d.contact.namePlaceholder)}" autocomplete="name" />
                </div>
                <div class="field">
                  <label for="contact-email">${escapeHtml(d.contact.emailLabel)} *</label>
                  <input id="contact-email" name="email" type="email" required placeholder="${escapeHtml(d.contact.emailPlaceholder)}" autocomplete="email" />
                </div>
              </div>

              <div class="form-grid">
                <div class="field">
                  <label for="contact-phone">${escapeHtml(d.contact.phoneLabel)}</label>
                  <input id="contact-phone" name="phone" type="tel" placeholder="${escapeHtml(d.contact.phonePlaceholder)}" autocomplete="tel" />
                </div>
                <div class="field">
                  <label for="contact-project-type">${escapeHtml(d.contact.projectTypeLabel)}</label>
                  <select id="contact-project-type" name="projectType">
                    ${projectOptionsHtml}
                  </select>
                </div>
              </div>

              <div class="field">
                <label for="contact-message">${escapeHtml(d.contact.messageLabel)} *</label>
                <textarea id="contact-message" name="message" rows="5" required placeholder="${escapeHtml(d.contact.messagePlaceholder)}"></textarea>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn btn-primary">📨 ${escapeHtml(d.contact.submitBtn)}</button>
                <button type="button" id="send-whatsapp-btn" class="btn btn-whatsapp">💬 ${escapeHtml(d.contact.whatsappBtn)}</button>
              </div>
              <div id="form-status" class="form-status" role="status" aria-live="polite"></div>
            </form>
          </div>

          <aside class="contact-info-card">
            <h3 style="font-size:1.2rem;font-weight:800;margin-bottom:18px;">📞 ${escapeHtml(d.contact.directChannelsTitle)}</h3>

            <div class="channel-item">
              <h4>${escapeHtml(d.contact.whatsappCardTitle)}</h4>
              <div style="display:grid;gap:6px;">
                <a href="${waHref}" target="_blank" rel="noopener noreferrer">💬 WhatsApp 1 : ${SITE_CONFIG.phonePrimary}</a>
                <a href="${SITE_CONFIG.whatsappSecondaryUrl}" target="_blank" rel="noopener noreferrer">💬 WhatsApp 2 : ${SITE_CONFIG.phoneSecondary}</a>
                <a href="tel:${SITE_CONFIG.phonePrimaryRaw}" style="color:var(--text-secondary);font-size:0.88rem;">📱 ${isEn ? 'Call directly' : 'Appel téléphonique direct'}</a>
              </div>
            </div>

            <div class="channel-item">
              <h4>${escapeHtml(d.contact.emailCardTitle)}</h4>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
                <button type="button" id="copy-email-btn" class="btn btn-secondary btn-sm" style="padding:5px 12px;font-size:0.78rem;" data-email="${SITE_CONFIG.email}">
                  📋 ${isEn ? 'Copy' : 'Copier'}
                </button>
              </div>
            </div>

            <div class="channel-item">
              <h4>LinkedIn & GitHub</h4>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:4px;">
                <a href="${SITE_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer">in linkedin.com/in/debora-akwa</a>
                <a href="${SITE_CONFIG.githubProfileUrl}" target="_blank" rel="noopener noreferrer">🐙 github.com/DeboraQueen237</a>
              </div>
            </div>

            <div class="channel-item" style="margin-bottom:0;">
              <h4>${escapeHtml(d.contact.locationCardTitle)}</h4>
              <p style="font-size:0.92rem;font-weight:600;color:var(--text-primary);">📍 ${escapeHtml(d.contact.locationValue)}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div style="max-width:520px;">
        <div class="brand">
          <span class="brand-mark">D<span>A</span></span>
          <span>Akwa Tchio Débora Princesse</span>
        </div>
        <p style="margin-top:10px;font-size:0.9rem;color:var(--text-muted);">${escapeHtml(d.footer.tagline)}</p>
        <p style="margin-top:8px;font-size:0.82rem;color:var(--text-muted);">© ${new Date().getFullYear()} Akwa Tchio Débora Princesse. ${escapeHtml(d.footer.legal)}</p>
      </div>

      <div class="social-links">
        <a href="${d.cvHref}" class="btn btn-gold btn-sm">📄 CV</a>
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
        <a href="${SITE_CONFIG.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">LinkedIn</a>
        <a href="${SITE_CONFIG.githubProfileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub</a>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp Quick Action -->
  <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="floating-wa" aria-label="${escapeHtml(d.contact.whatsappCta)}">
    <span aria-hidden="true">💬</span>
    <span class="wa-text">${escapeHtml(d.contact.whatsappCta)}</span>
  </a>

  <!-- Case Study Modal -->
  <dialog id="case-study-modal" class="case-modal" aria-label="${isEn ? 'Project Case Study' : 'Étude de cas du projet'}">
    <div class="modal-content">
      <div class="modal-header">
        <span class="eyebrow" style="margin:0;">${isEn ? 'Technical Case Study' : 'Étude de Cas Technique'}</span>
        <button type="button" id="case-study-close" class="modal-close" aria-label="${isEn ? 'Close' : 'Fermer'}">✕</button>
      </div>
      <div id="case-study-body"></div>
    </div>
  </dialog>

  <script src="${assetPrefix}assets/app.js" defer></script>
</body>
</html>
`;
}
