import { SITE_CONFIG, PORTFOLIO_DATA } from '../data/portfolioData.mjs';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPortfolioJsonLd(lang) {
  const data = PORTFOLIO_DATA[lang];
  const pageUrl =
    lang === 'fr' ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}/en/`;
  const portraitAbs = `${SITE_CONFIG.siteUrl}/${SITE_CONFIG.portraitImage}`;
  const ogAbs = `${SITE_CONFIG.siteUrl}/${SITE_CONFIG.ogImage}`;

  const allSkills = data.skills.categories.flatMap((c) => c.items);

  const personId = `${SITE_CONFIG.siteUrl}/#person`;
  const websiteId = `${SITE_CONFIG.siteUrl}/#website`;
  const serviceId = `${SITE_CONFIG.siteUrl}/#freelance-service`;

  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name: 'Akwa Tchio Débora Princesse',
      givenName: 'Débora Princesse',
      familyName: 'Akwa Tchio',
      alternateName: [
        'Débora Akwa',
        'Debora Princesse Akwa Tchio',
        'DeboraQueen237',
      ],
      jobTitle:
        lang === 'fr'
          ? 'Développeuse Web Full-Stack & Conceptrice de Solutions IA'
          : 'Full-Stack Web Developer & AI Solutions Builder',
      description: data.meta.description,
      url: `${SITE_CONFIG.siteUrl}/`,
      image: portraitAbs,
      email: `mailto:${SITE_CONFIG.email}`,
      telephone: SITE_CONFIG.phonePrimaryRaw,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE_CONFIG.locationCity,
        addressCountry: SITE_CONFIG.locationCountryCode,
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Keyce Informatique & Intelligence Artificielle',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Yaoundé',
            addressCountry: 'CM',
          },
        },
      ],
      knowsAbout: allSkills,
      knowsLanguage: [
        { '@type': 'Language', name: 'French', alternateName: 'fr' },
        { '@type': 'Language', name: 'English', alternateName: 'en' },
      ],
      sameAs: [
        SITE_CONFIG.githubProfileUrl,
        SITE_CONFIG.linkedinUrl,
        ...data.projects.items.map((p) => p.repoUrl),
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${SITE_CONFIG.siteUrl}/`,
      name: 'Akwa Tchio Débora Princesse — Portfolio & CV',
      inLanguage: ['fr', 'en'],
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${pageUrl}#profilepage`,
      url: pageUrl,
      name: data.meta.title,
      description: data.meta.description,
      inLanguage: lang,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      primaryImageOfPage: ogAbs,
      dateModified: new Date().toISOString().split('T')[0],
    },
    {
      '@type': 'ProfessionalService',
      '@id': serviceId,
      name: 'Akwa Tchio Débora Princesse — Développement Web Full-Stack & IA Freelance',
      image: ogAbs,
      url: pageUrl,
      telephone: SITE_CONFIG.phonePrimaryRaw,
      email: SITE_CONFIG.email,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Yaoundé',
        addressRegion: 'Centre',
        addressCountry: 'CM',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_CONFIG.latitude,
        longitude: SITE_CONFIG.longitude,
      },
      areaServed: [
        { '@type': 'Country', name: 'Cameroon' },
        { '@type': 'Place', name: 'Worldwide (Remote)' },
      ],
      founder: { '@id': personId },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: data.services.title,
        itemListElement: data.services.items.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.desc,
          },
        })),
      },
    },
    {
      '@type': 'ItemList',
      name: data.projects.title,
      itemListElement: data.projects.items.map((proj, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: proj.title,
          description: `${proj.subtitle}. ${proj.solution}`,
          codeRepository: proj.repoUrl,
          programmingLanguage: proj.stack,
          author: { '@id': personId },
          ...(proj.demoUrl ? { url: proj.demoUrl } : {}),
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: data.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function buildHeadHtml({
  lang,
  title,
  description,
  canonicalPath,
  altFrPath,
  altEnPath,
  assetPrefix,
  cssFile,
  jsonLd,
}) {
  const data = PORTFOLIO_DATA[lang];
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${canonicalPath}`;
  const frUrl = `${SITE_CONFIG.siteUrl}${altFrPath}`;
  const enUrl = `${SITE_CONFIG.siteUrl}${altEnPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}/${SITE_CONFIG.ogImage}`;

  return `
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="keywords" content="${escapeHtml(data.meta.keywords.join(', '))}" />
  <meta name="author" content="Akwa Tchio Débora Princesse" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="theme-color" content="#070b14" />

  <!-- Local & Regional SEO (Yaoundé, Cameroun) -->
  <meta name="geo.region" content="CM-CE" />
  <meta name="geo.placename" content="Yaoundé, Cameroun" />
  <meta name="geo.position" content="${SITE_CONFIG.latitude};${SITE_CONFIG.longitude}" />
  <meta name="ICBM" content="${SITE_CONFIG.latitude}, ${SITE_CONFIG.longitude}" />

  <!-- Canonical & Multilingual hreflang -->
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="fr" href="${frUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="x-default" href="${frUrl}" />
  <link rel="alternate" type="text/plain" href="${SITE_CONFIG.siteUrl}/llms.txt" title="LLM & AI Context (GEO)" />

  <!-- Open Graph / WhatsApp / LinkedIn / Facebook -->
  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content="Akwa Tchio Débora Princesse — Portfolio & CV" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:secure_url" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Akwa Tchio Débora Princesse — Full-Stack Web & AI Developer" />
  <meta property="og:locale" content="${data.locale}" />
  <meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_US' : 'fr_FR'}" />
  <meta property="profile:first_name" content="Débora Princesse" />
  <meta property="profile:last_name" content="Akwa Tchio" />
  <meta property="profile:username" content="DeboraQueen237" />

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />

  <!-- Icons & Web App Manifest -->
  <link rel="icon" type="image/svg+xml" href="${assetPrefix}favicon.svg" />
  <link rel="manifest" href="${assetPrefix}site.webmanifest" />

  <!-- Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <link rel="stylesheet" href="${assetPrefix}assets/${cssFile}" />
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}`;
}

export function buildSitemapXml() {
  const today = new Date().toISOString().split('T')[0];
  const pages = [
    { loc: '/', fr: '/', en: '/en/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/en/', fr: '/', en: '/en/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/cv.html', fr: '/cv.html', en: '/en/cv.html', priority: '0.9', changefreq: 'monthly' },
    { loc: '/en/cv.html', fr: '/cv.html', en: '/en/cv.html', priority: '0.8', changefreq: 'monthly' },
  ];

  const entries = pages
    .map(
      (p) => `  <url>
    <loc>${SITE_CONFIG.siteUrl}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_CONFIG.siteUrl}${p.fr}" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_CONFIG.siteUrl}${p.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_CONFIG.siteUrl}${p.fr}" />
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

export function buildRobotsTxt() {
  return `User-agent: *
Allow: /

# Explicitly welcome AI / Generative Search crawlers (GEO Optimization)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_CONFIG.siteUrl}/sitemap.xml
`;
}

export function buildLlmsTxt() {
  const fr = PORTFOLIO_DATA.fr;
  const projectLines = fr.projects.items
    .map(
      (p) =>
        `- **${p.title}** (${p.stack.join(', ')}): ${p.subtitle}. ${p.solution} [GitHub](${p.repoUrl})${p.demoUrl ? ` | [Live Demo](${p.demoUrl})` : ''}`
    )
    .join('\n');

  return `# Akwa Tchio Débora Princesse — Développeuse Web Full-Stack & Solutions IA

> Développeuse Web Full-Stack, Mobile & Intelligence Artificielle basée à Yaoundé (Cameroun), disponible pour des missions freelance avec les entreprises, startups et particuliers (sur site et à distance / international).

## Identité & Contact Direct
- **Nom complet** : Akwa Tchio Débora Princesse
- **Rôle** : Développeuse Web Full-Stack & Conceptrice de Solutions IA (Freelance)
- **Localisation** : Yaoundé, Cameroun (Fuseau UTC+1 • Télétravail international)
- **E-mail professionnel** : ${SITE_CONFIG.email}
- **Téléphone & WhatsApp** : ${SITE_CONFIG.phonePrimary} / ${SITE_CONFIG.phoneSecondary}
- **GitHub** : ${SITE_CONFIG.githubProfileUrl}
- **LinkedIn** : ${SITE_CONFIG.linkedinUrl}
- **Portfolio (FR)** : ${SITE_CONFIG.siteUrl}/
- **Portfolio (EN)** : ${SITE_CONFIG.siteUrl}/en/
- **CV PDF (FR)** : ${SITE_CONFIG.siteUrl}/${SITE_CONFIG.cvPdfFr}
- **CV PDF (EN)** : ${SITE_CONFIG.siteUrl}/${SITE_CONFIG.cvPdfEn}

## Formation Académique
- **Keyce Informatique & Intelligence Artificielle (Groupe IUGEE, Yaoundé)** : Étudiante en Informatique & Intelligence Artificielle (Génie logiciel, Web Full-Stack, Mobile, IA & Data).
- **Baccalauréat Scientifique Série C** : Mathématiques & Sciences Physiques (Cameroun).

## Compétences Techniques Clés
- **Front-End & Web** : HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, Blazor WebAssembly, WordPress
- **Back-End & Architecture** : Python (Django, FastAPI), PHP (Laravel), Node.js (NestJS), C# (.NET 8 / .NET 10)
- **Bases de Données & Modélisation** : PostgreSQL, MySQL, SQLite, Prisma ORM, UML, Merise
- **IA, Data & Cybersécurité** : PyTorch, ONNX Runtime (IA hors-ligne), Streamlit, YARA / EDR, Réseaux P2P (TCP/UDP)
- **Mobile, UI/UX & Outils** : Flutter, Dart, Figma, Canva, Git, GitHub Actions CI/CD, Docker, Scrum / Agile

## Services Freelance Proposés
1. Conception d'applications web sur-mesure, SaaS multi-tenant et ERP métiers.
2. Création de sites vitrines professionnels, plateformes événementielles et sites WordPress optimisés SEO.
3. Intégration d'intelligence artificielle, outils d'aide à la décision et automatisation Python.
4. Développement d'applications mobiles multiplateformes Android/iOS avec Flutter.

## Réalisations & Projets Open-Source Majeurs
${projectLines}
`;
}
