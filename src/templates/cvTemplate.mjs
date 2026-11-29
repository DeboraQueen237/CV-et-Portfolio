import { SITE_CONFIG, PORTFOLIO_DATA } from '../data/portfolioData.mjs';
import { escapeHtml, buildHeadHtml } from './seoSchema.mjs';

export function renderCvPage(lang) {
  const d = PORTFOLIO_DATA[lang];
  const isEn = lang === 'en';
  const assetPrefix = isEn ? '../' : './';
  const portraitSrc = `${assetPrefix}${SITE_CONFIG.portraitImage}`;

  const cvJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: d.meta.cvTitle,
    description: d.meta.cvDescription,
    url: `${SITE_CONFIG.siteUrl}${isEn ? '/en/cv.html' : '/cv.html'}`,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      name: 'Akwa Tchio Débora Princesse',
      jobTitle: `${d.hero.role} ${d.hero.roleHighlight}`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phonePrimaryRaw,
      sameAs: [SITE_CONFIG.githubProfileUrl, SITE_CONFIG.linkedinUrl],
    },
  });

  const head = buildHeadHtml({
    lang,
    title: d.meta.cvTitle,
    description: d.meta.cvDescription,
    canonicalPath: isEn ? '/en/cv.html' : '/cv.html',
    altFrPath: '/cv.html',
    altEnPath: '/en/cv.html',
    assetPrefix,
    cssFile: 'cv.css',
    jsonLd: cvJsonLd,
  });

  const skillGroupsHtml = d.skills.categories
    .map(
      (cat) => `
        <div class="cv-skill-group">
          <strong>${escapeHtml(cat.title)}</strong>
          <span>${escapeHtml(cat.items.join(' • '))}</span>
        </div>`
    )
    .join('');

  const softSkillsHtml = d.about.strengths
    .map((s) => `<li><strong>${escapeHtml(s.title)}</strong></li>`)
    .join('');

  const langsHtml = d.skills.languages
    .map(
      (l) =>
        `<li><strong>${escapeHtml(l.name)}</strong> : ${escapeHtml(l.level)}</li>`
    )
    .join('');

  const interestsHtml = d.about.passions
    .map((p) => `<li>${escapeHtml(p)}</li>`)
    .join('');

  const experiencesHtml = d.journey.experiences
    .map(
      (ex) => `
        <div class="cv-exp-item">
          <div class="cv-exp-head">
            <h3>${escapeHtml(ex.role)}</h3>
            <span>${escapeHtml(ex.period)}</span>
          </div>
          <div class="cv-exp-org">${escapeHtml(ex.org)}</div>
          <ul class="cv-exp-bullets">
            ${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </div>`
    )
    .join('');

  // Top 6 flagship projects on the A4 sheet for crisp 1-page executive density
  const topProjects = d.projects.items.slice(0, 6);
  const projectsHtml = topProjects
    .map(
      (p) => `
        <div class="cv-proj-card">
          <h4><a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.title)}</a></h4>
          <div class="cv-proj-stack">${escapeHtml(p.stack.slice(0, 5).join(' · '))}</div>
          <p>${escapeHtml(p.solution)}</p>
        </div>`
    )
    .join('');

  const educationHtml = d.journey.education
    .map(
      (ed) => `
        <div class="cv-edu-item">
          <div class="cv-exp-head">
            <h3>${escapeHtml(ed.degree)}</h3>
            <span>${escapeHtml(ed.period)}</span>
          </div>
          <div class="cv-exp-org">${escapeHtml(ed.school)}</div>
          <p style="font-size:9.5px;color:var(--ink-soft);">${escapeHtml(ed.desc)}</p>
        </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>${head}
</head>
<body>
  <nav class="cv-toolbar" aria-label="CV Actions">
    <div class="toolbar-group">
      <a href="${d.homeHref}" class="tbtn">${escapeHtml(d.cvPage.backToPortfolio)}</a>
      <a href="${d.altCvHref}" class="tbtn tbtn-gold">🌐 ${escapeHtml(d.cvPage.switchLang)}</a>
    </div>
    <div class="toolbar-group">
      <button type="button" onclick="window.print()" class="tbtn">🖨 ${escapeHtml(d.cvPage.printCv)}</button>
      <a href="${d.cvPdfHref}" download class="tbtn tbtn-primary">⬇ ${escapeHtml(d.cvPage.downloadPdf)}</a>
    </div>
  </nav>

  <main class="cv-sheet">
    <header class="cv-header">
      <div class="cv-photo">
        <img src="${portraitSrc}" alt="Akwa Tchio Débora Princesse" width="200" height="200" />
      </div>
      <div class="cv-title-block">
        <h1>AKWA TCHIO DÉBORA PRINCESSE</h1>
        <div class="cv-role">${escapeHtml(d.hero.role)} ${escapeHtml(d.hero.roleHighlight)}</div>
        <span class="cv-badge">● ${escapeHtml(d.cvPage.availabilityBadge)}</span>
      </div>
      <div class="cv-contacts">
        <div>📍 Yaoundé, ${isEn ? 'Cameroon (Remote OK)' : 'Cameroun (Sur site & Remote)'}</div>
        <div>✉️ <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></div>
        <div>📞 <a href="https://wa.me/237695199134">${SITE_CONFIG.phonePrimary}</a> / ${SITE_CONFIG.phoneSecondary}</div>
        <div>🔗 <a href="${SITE_CONFIG.linkedinUrl}">linkedin.com/in/debora-akwa</a></div>
        <div>💻 <a href="${SITE_CONFIG.githubProfileUrl}">github.com/DeboraQueen237</a></div>
        <div>🌐 <a href="${SITE_CONFIG.siteUrl}/">deboraqueen237.github.io/CV-et-Portfolio</a></div>
      </div>
    </header>

    <div class="cv-body">
      <aside class="cv-sidebar">
        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.coreSkillsTitle)}</h2>
          ${skillGroupsHtml}
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.softSkillsTitle)}</h2>
          <ul class="cv-list-compact">
            ${softSkillsHtml}
          </ul>
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.languagesTitle)}</h2>
          <ul class="cv-list-compact">
            ${langsHtml}
          </ul>
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.interestsTitle)}</h2>
          <ul class="cv-list-compact">
            ${interestsHtml}
          </ul>
        </section>
      </aside>

      <div class="cv-main">
        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.profileTitle)}</h2>
          <p class="cv-summary">${escapeHtml(d.cvPage.profileSummary)}</p>
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.experienceTitle)}</h2>
          ${experiencesHtml}
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.projectsTitle)}</h2>
          <div class="cv-proj-grid">
            ${projectsHtml}
          </div>
        </section>

        <section>
          <h2 class="cv-sec-title">${escapeHtml(d.cvPage.educationTitle)}</h2>
          ${educationHtml}
        </section>
      </div>
    </div>
  </main>
</body>
</html>
`;
}
