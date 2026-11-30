# 🌟 Portfolio & CV Officiel — Akwa Tchio Débora Princesse

<p align="center">
  <img src="public/images/og-cover.png" alt="Bannière Portfolio Akwa Tchio Débora Princesse" width="860" />
</p>

<p align="center">
  <b>Développeuse Web Full-Stack & Conceptrice de Solutions IA</b><br/>
  📍 Yaoundé, Cameroun • Disponible pour missions Freelance (Entreprises, Startups & Particuliers — Sur site & Remote)
</p>

<p align="center">
  <a href="https://cv-et-portfolio-eight.vercel.app/"><img src="https://img.shields.io/badge/Portfolio_Live_(FR)-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio FR" /></a>
  <a href="https://cv-et-portfolio-eight.vercel.app/en/index.html"><img src="https://img.shields.io/badge/Live_Portfolio_(EN)-0F172A?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio EN" /></a>
  <a href="https://cv-et-portfolio-eight.vercel.app/cv.html"><img src="https://img.shields.io/badge/CV_Web_&_PDF_(A4)-F59E0B?style=for-the-badge&logo=adobeacrobatreader&logoColor=black" alt="CV A4" /></a>
  <a href="https://www.linkedin.com/in/debora-akwa"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://wa.me/237695199134"><img src="https://img.shields.io/badge/WhatsApp-+237_695_19_91_34-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
</p>

---

## 🔗 Accès Rapide aux Pages Déployées (Vercel — Rapide Cameroun & International)

| Ressource | Lien Direct |
| :--- | :--- |
| **Portfolio Principal (Français)** | [https://cv-et-portfolio-eight.vercel.app/](https://cv-et-portfolio-eight.vercel.app/) |
| **Portfolio International (English)** | [https://cv-et-portfolio-eight.vercel.app/en/index.html](https://cv-et-portfolio-eight.vercel.app/en/index.html) |
| **CV Web Interactif & Imprimable (FR)** | [https://cv-et-portfolio-eight.vercel.app/cv.html](https://cv-et-portfolio-eight.vercel.app/cv.html) |
| **Interactive Web Resume (EN)** | [https://cv-et-portfolio-eight.vercel.app/en/cv.html](https://cv-et-portfolio-eight.vercel.app/en/cv.html) |
| **Téléchargement Direct CV PDF (FR)** | [CV-Akwa-Tchio-Debora-Princesse-FR.pdf](https://cv-et-portfolio-eight.vercel.app/cv/CV-Akwa-Tchio-Debora-Princesse-FR.pdf) |
| **Direct PDF Resume Download (EN)** | [CV-Akwa-Tchio-Debora-Princesse-EN.pdf](https://cv-et-portfolio-eight.vercel.app/cv/CV-Akwa-Tchio-Debora-Princesse-EN.pdf) |

---

## ✨ Points Forts & Fonctionnalités

1. **Double Expérience Bilingue (`FR` / `EN`)** : pages pré-rendues statiquement en français et en anglais pour une indexation Google optimale dans les deux langues (`hreflang`).
2. **Design Sur-Mesure & Mode Sombre / Clair** : identité visuelle haut de gamme (Bleu Saphir Royal & Or Ambré), animations fluides, accessibilité clavier/ARIA et responsive 100 % mobile-first.
3. **10 Études de Cas Techniques Interactives** : filtrage dynamique par domaine (*Web & SaaS*, *IA & Mobile*, *Logiciel & Cybersécurité*) et modale détaillée pour chaque projet (`WeddingOS`, `DermIA`, `NyangoPress`, `SENTINEL v2`, `Nexus`, `NextStar`, `PharmaStock`, `GUARDIAN-AI`, `WhatsApp P2P`, `Saveurs`).
4. **CV Professionnel Format A4 (Compatible ATS)** :
   - Version web dédiée avec barre d'impression `@media print` calibrée sur une page A4 exacte (`210mm × 297mm`).
   - Fichiers PDF vectoriels pré-générés en français et en anglais téléchargeables en 1 clic sur smartphone comme sur ordinateur.
5. **Système de Contact Multicanal** :
   - Formulaire de demande de devis connecté à `deboraprincesse237@gmail.com` (via AJAX `FormSubmit` + repli automatique `mailto:`).
   - Bouton **« Envoyer directement sur WhatsApp »** pré-remplissant automatiquement les informations saisies vers `+237 695 19 91 34`.
   - Bouton flottant WhatsApp, copie d'e-mail en 1 clic et liens directs LinkedIn / GitHub.
6. **Référencement Complet SEO & GEO (Moteurs de Recherche + Moteurs IA)** :
   - **SEO Technique** : balises canoniques, métadonnées géolocalisées (`Yaoundé, CM`), aperçus sociaux Open Graph (`1200×630`) et Twitter Cards, `sitemap.xml` multilingue et `robots.txt`.
   - **Schema.org JSON-LD (`@graph`)** : entités reliées `Person`, `ProfilePage`, `WebSite`, `ProfessionalService`, `ItemList` (`SoftwareSourceCode`) et `FAQPage`.
   - **GEO (Generative Engine Optimization)** : fichiers [`llms.txt`](https://cv-et-portfolio-eight.vercel.app/llms.txt) et `llms-full.txt` structurés pour permettre à **ChatGPT, Gemini, Claude et Perplexity** de citer fidèlement le profil, les services freelance et les projets de Débora.
   - **Ultra-Performance** : zéro dépendance JavaScript lourde côté client (`~8.8 Ko` de JS et `~23 Ko` de CSS).

---

## 🗂️ Architecture du Dépôt

```text
CV-et-Portfolio/
├── .github/workflows/
│   └── deploy.yml                 # Déploiement continu gratuit vers GitHub Pages
├── public/
│   ├── cv/                        # CV PDF officiels A4 (FR & EN)
│   ├── images/
│   │   ├── debora-portrait.jpg    # Portrait professionnel retouché studio
│   │   ├── og-cover.png           # Bannière Open Graph 1200x630 (WhatsApp / LinkedIn)
│   │   └── projects/              # Aperçus haute définition des 10 projets
│   └── favicon.svg                # Monogramme vectoriel DA
├── scripts/
│   ├── build.mjs                  # Générateur statique HTML + SEO + GEO -> dist/
│   ├── generate-pdfs.mjs          # Export automatique des CV HTML vers PDF A4
│   ├── generate-visuals.mjs       # Génération des aperçus UI projets & bannière OG
│   └── preview.mjs                # Serveur local de prévisualisation (port 4173)
├── src/
│   ├── client/app.js              # Thème clair/sombre, filtres, modales, formulaire & WhatsApp
│   ├── data/portfolioData.mjs     # Source unique de données bilingues (FR & EN)
│   ├── styles/
│   │   ├── portfolio.css          # Design system responsive du Portfolio
│   │   └── cv.css                 # Mise en page A4 écran & impression du CV
│   └── templates/
│       ├── portfolioTemplate.mjs  # Template sémantique du Portfolio
│       ├── cvTemplate.mjs         # Template sémantique du CV A4
│       └── seoSchema.mjs          # Générateur Meta, OpenGraph, JSON-LD, Sitemap & llms.txt
├── netlify.toml                   # Configuration prête pour Netlify (optionnel)
├── vercel.json                    # Configuration prête pour Vercel (optionnel)
└── package.json
```

---

## 🚀 Développement Local & Mise à Jour

Prérequis : **Node.js 20+** installé sur la machine.

```bash
# 1. Générer tout le site statique dans dist/
npm run build

# 2. Prévisualiser localement sur http://localhost:4173
npm run preview

# 3. (Optionnel) Régénérer les fichiers PDF du CV après modification
npm run pdfs
```

### Comment ajouter un projet ou modifier tes informations ?
Toutes les données (textes FR/EN, numéro de téléphone, compétences, formations, projets) sont centralisées dans **un seul fichier** :
👉 [`src/data/portfolioData.mjs`](src/data/portfolioData.mjs)

Une fois modifié, exécute simplement `git commit` et `git push` : le workflow **GitHub Actions** reconstruit et met à jour le site en ligne automatiquement en moins de 30 secondes !

---

## 📈 Guide Post-Déploiement (SEO & Formulaire)

1. **Activer la réception e-mail du formulaire** :
   - Lors du tout premier test du formulaire sur le site en ligne, **FormSubmit** enverra un e-mail de vérification à `deboraprincesse237@gmail.com`. Clique une seule fois sur **« Activate Form »** dans cet e-mail : toutes les demandes suivantes arriveront directement dans ta boîte de réception.
   - *Note : Le bouton « Envoyer directement sur WhatsApp » fonctionne immédiatement sans aucune activation préalable.*
2. **Indexer le site sur Google en 2 minutes** :
   - Ouvre [Google Search Console](https://search.google.com/search-console).
   - Ajoute le préfixe d'URL principal : `https://cv-et-portfolio-eight.vercel.app/`
   - Dans l'onglet **Sitemaps**, soumets : `sitemap.xml`
3. **Déploiement continu automatique (Vercel + GitHub)** :
   - Chaque `git push` sur la branche `main` met automatiquement à jour le site principal en 5 secondes sur [cv-et-portfolio-eight.vercel.app](https://cv-et-portfolio-eight.vercel.app/).

---

## 📬 Contact

- **Nom** : Akwa Tchio Débora Princesse
- **E-mail** : [deboraprincesse237@gmail.com](mailto:deboraprincesse237@gmail.com)
- **Téléphone / WhatsApp** : [+237 695 19 91 34](https://wa.me/237695199134) / +237 674 36 53 91
- **LinkedIn** : [linkedin.com/in/debora-akwa](https://www.linkedin.com/in/debora-akwa)
- **GitHub** : [github.com/DeboraQueen237](https://github.com/DeboraQueen237)
