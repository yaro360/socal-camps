#!/usr/bin/env node
/**
 * SEO & AEO Generator for SoCal Youth Camps & Sports Directory
 * Generates static HTML landing pages, sitemaps, robots.txt, and AI-friendly manifests
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = join(__dirname, '..');
const DIST_DIR = join(ROOT_DIR, 'dist');

// Configuration
const RAW_SITE_URL = process.env.SITE_URL || 'https://yaro360.github.io/socal-camps';
const BASE_PATH = process.env.VITE_BASE_PATH || '/socal-camps/';
const INDEXNOW_KEY = '7a9c4e2f8b1d6053a2e9c7f4b8d10635';

// Normalize SITE_URL to not include the base path if it already ends with it
// This handles both custom domain (SITE_URL=https://example.com, BASE_PATH=/) 
// and GitHub Pages (SITE_URL=https://user.github.io/repo, BASE_PATH=/repo/)
const SITE_URL = RAW_SITE_URL.endsWith(BASE_PATH.replace(/\/$/, '')) 
  ? RAW_SITE_URL.replace(new RegExp(BASE_PATH.replace(/\/$/, '') + '$'), '').replace(/\/$/, '')
  : RAW_SITE_URL.replace(/\/$/, '');

// Full base URL including the path
const FULL_BASE_URL = `${SITE_URL}${BASE_PATH}`.replace(/\/+$/, '/');

// Load programs data
const programsData = JSON.parse(readFileSync(join(ROOT_DIR, 'src/data/programs.json'), 'utf-8'));
const programs = programsData.programs;

// Helpers
function slugify(str) {
  return str.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeXml(str) {
  return escapeHtml(str);
}

function formatPrice(program) {
  if (program.budget_tier === 'Free / Low-Cost (<$100)') {
    return program.cost_summary.includes('FREE') ? 'Free' : 'Under $100';
  }
  return program.budget_tier;
}

function getAgeRange(progs) {
  const mins = progs.map(p => p.age_min);
  const maxs = progs.map(p => p.age_max);
  return `ages ${Math.min(...mins)}–${Math.max(...maxs)}`;
}

function getPriceRange(progs) {
  const tiers = [...new Set(progs.map(p => p.budget_tier))];
  if (tiers.length === 1) return tiers[0];
  if (tiers.includes('Free / Low-Cost (<$100)')) return 'Free to Premium';
  return 'Various price ranges';
}

function ensureDir(dir) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

// Extract unique values
function getUniqueCities() {
  return [...new Set(programs.map(p => p.city))].sort();
}

function getUniqueCategories() {
  const cats = new Set();
  programs.forEach(p => p.categories.forEach(c => cats.add(c)));
  return [...cats].sort();
}

function getUniqueSeasons() {
  const seasons = new Set();
  programs.forEach(p => p.seasons.forEach(s => seasons.add(s)));
  return [...seasons];
}

function getFreeOrLowCostPrograms() {
  return programs.filter(p => p.budget_tier === 'Free / Low-Cost (<$100)');
}

// Get programs by filter
function getProgramsByCity(city) {
  return programs.filter(p => p.city === city);
}

function getProgramsByCategory(category) {
  return programs.filter(p => p.categories.includes(category));
}

function getProgramsBySeason(season) {
  return programs.filter(p => p.seasons.includes(season));
}

// Generate stats
const cities = getUniqueCities();
const categories = getUniqueCategories();
const seasons = getUniqueSeasons();
const freePrograms = getFreeOrLowCostPrograms();

console.log(`\n📊 Generating SEO/AEO assets for:`);
console.log(`   ${programs.length} programs`);
console.log(`   ${cities.length} cities: ${cities.join(', ')}`);
console.log(`   ${categories.length} categories`);
console.log(`   ${seasons.length} seasons`);
console.log(`   ${freePrograms.length} free/low-cost programs\n`);

// HTML Template
function generateLandingPage({ title, description, canonical, breadcrumbs, summaryBlock, programsList, relatedLinks, pageType, filterParams }) {
  const verifiedDate = programsData.generated.split(' ')[0];
  
  const breadcrumbsJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  });

  const itemListJson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": title,
    "description": description,
    "numberOfItems": programsList.length,
    "itemListElement": programsList.slice(0, 20).map((program, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": program.name,
      "url": program.website_url
    }))
  });

  const programsHtml = programsList.map(program => `
      <article class="program-card">
        <h3>${escapeHtml(program.name)}</h3>
        <p class="provider">${escapeHtml(program.provider)}</p>
        <div class="details">
          <span class="tag age">${escapeHtml(program.age_label)}</span>
          <span class="tag budget">${escapeHtml(program.budget_tier)}</span>
          <span class="tag seasons">${program.seasons.join(', ')}</span>
        </div>
        <p class="summary">${escapeHtml(program.activities_summary)}</p>
        <p class="schedule"><strong>Hours:</strong> ${escapeHtml(program.hours)}</p>
        <p class="cost"><strong>Cost:</strong> ${escapeHtml(program.cost_summary)}</p>
        <p class="notes"><strong>Registration:</strong> ${escapeHtml(program.registration_notes)}</p>
        <a href="${escapeHtml(program.website_url)}" target="_blank" rel="noopener" class="register-link">Official Registration →</a>
      </article>`).join('\n');

  const relatedLinksHtml = relatedLinks.map(link => 
    `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
  ).join('\n          ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${FULL_BASE_URL}og-image.png">
  <meta property="og:site_name" content="SoCal Youth Camps & Sports Directory">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${FULL_BASE_URL}og-image.png">
  
  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="${BASE_PATH}favicon.svg">
  
  <!-- Structured Data -->
  <script type="application/ld+json">${breadcrumbsJson}</script>
  <script type="application/ld+json">${itemListJson}</script>
  
  <style>
    :root {
      --orange-500: #f97316;
      --orange-600: #ea580c;
      --orange-700: #c2410c;
      --gray-50: #f9fafb;
      --gray-100: #f3f4f6;
      --gray-200: #e5e7eb;
      --gray-300: #d1d5db;
      --gray-500: #6b7280;
      --gray-700: #374151;
      --gray-800: #1f2937;
      --gray-900: #111827;
    }
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: var(--gray-800);
      background: var(--gray-50);
    }
    
    a { color: var(--orange-600); text-decoration: none; }
    a:hover { text-decoration: underline; }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    
    header {
      background: linear-gradient(135deg, var(--orange-600), var(--orange-500));
      color: white;
      padding: 2rem 0;
    }
    
    header h1 {
      font-size: 1.75rem;
      margin-bottom: 0.5rem;
    }
    
    header p {
      opacity: 0.9;
      font-size: 1rem;
    }
    
    .breadcrumb {
      background: white;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--gray-200);
      font-size: 0.875rem;
    }
    
    .breadcrumb a { color: var(--gray-500); }
    .breadcrumb span { color: var(--gray-700); }
    
    .quick-answer {
      background: white;
      border: 2px solid var(--orange-500);
      border-radius: 12px;
      padding: 1.5rem;
      margin: 1.5rem 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    
    .quick-answer h2 {
      color: var(--orange-700);
      font-size: 1.125rem;
      margin-bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .quick-answer ul {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0.75rem;
    }
    
    .quick-answer li {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .quick-answer .icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }
    
    .cta-box {
      background: var(--orange-500);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      margin-top: 1rem;
      text-align: center;
    }
    
    .cta-box a {
      color: white;
      font-weight: 600;
      text-decoration: underline;
    }
    
    main { padding: 1.5rem 0 3rem; }
    
    .programs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
      margin-top: 1.5rem;
    }
    
    .program-card {
      background: white;
      border-radius: 12px;
      padding: 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      border: 1px solid var(--gray-200);
    }
    
    .program-card h3 {
      font-size: 1.1rem;
      color: var(--gray-900);
      margin-bottom: 0.25rem;
    }
    
    .program-card .provider {
      color: var(--gray-500);
      font-size: 0.875rem;
      margin-bottom: 0.75rem;
    }
    
    .program-card .details {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }
    
    .tag {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
    }
    
    .tag.age { background: #dbeafe; color: #1e40af; }
    .tag.budget { background: #dcfce7; color: #166534; }
    .tag.seasons { background: #fef3c7; color: #92400e; }
    
    .program-card .summary {
      font-size: 0.875rem;
      color: var(--gray-700);
      margin-bottom: 0.75rem;
    }
    
    .program-card .schedule,
    .program-card .cost,
    .program-card .notes {
      font-size: 0.8rem;
      color: var(--gray-600);
      margin-bottom: 0.5rem;
    }
    
    .register-link {
      display: inline-block;
      margin-top: 0.75rem;
      padding: 0.5rem 1rem;
      background: var(--orange-500);
      color: white !important;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .register-link:hover {
      background: var(--orange-600);
      text-decoration: none;
    }
    
    .related-links {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      margin-top: 2rem;
      border: 1px solid var(--gray-200);
    }
    
    .related-links h2 {
      font-size: 1.125rem;
      margin-bottom: 1rem;
      color: var(--gray-800);
    }
    
    .related-links-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    
    .related-links-grid a {
      padding: 0.5rem 1rem;
      background: var(--gray-100);
      border-radius: 6px;
      color: var(--gray-700);
      font-size: 0.875rem;
    }
    
    .related-links-grid a:hover {
      background: var(--orange-100);
      color: var(--orange-700);
      text-decoration: none;
    }
    
    footer {
      background: var(--gray-900);
      color: var(--gray-400);
      padding: 2rem 0;
      text-align: center;
    }
    
    footer a { color: var(--orange-500); }
    
    .verified-date {
      font-size: 0.75rem;
      color: var(--gray-500);
      margin-top: 1rem;
    }
    
    @media (max-width: 640px) {
      header h1 { font-size: 1.5rem; }
      .programs-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
    </div>
  </header>
  
  <nav class="breadcrumb">
    <div class="container">
      ${breadcrumbs.map((item, i) => 
        i === breadcrumbs.length - 1 
          ? `<span>${escapeHtml(item.name)}</span>`
          : `<a href="${escapeHtml(item.url)}">${escapeHtml(item.name)}</a> → `
      ).join('')}
    </div>
  </nav>
  
  <main class="container">
    <section class="quick-answer">
      <h2>
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Quick Answer
      </h2>
      ${summaryBlock}
      <div class="cta-box">
        <a href="${BASE_PATH}${filterParams ? `?${filterParams}` : ''}">🔍 Search & filter all programs in our interactive directory →</a>
      </div>
    </section>
    
    <h2 style="margin-top: 1.5rem; color: var(--gray-800);">All ${programsList.length} Programs</h2>
    <div class="programs-grid">
      ${programsHtml}
    </div>
    
    <section class="related-links">
      <h2>Explore More</h2>
      <div class="related-links-grid">
        ${relatedLinksHtml}
      </div>
    </section>
    
    <p class="verified-date">Data verified ${verifiedDate}. Prices and availability subject to change. Always confirm with the provider.</p>
  </main>
  
  <footer>
    <div class="container">
      <p><strong>SoCal Youth Camps & Sports Directory</strong></p>
      <p style="margin-top: 0.5rem;">Helping parents find verified camps, sports leagues, and classes for kids.</p>
      <p style="margin-top: 1rem;">
        <a href="${BASE_PATH}">Interactive Directory</a> · 
        <a href="${BASE_PATH}llms.txt">AI/LLM Manifest</a> · 
        <a href="https://github.com/yaro360/socal-camps" target="_blank" rel="noopener">GitHub</a>
      </p>
      <p style="margin-top: 0.75rem; font-size: 0.7rem; color: #6b7280;">
        Photos: <a href="https://unsplash.com/@princlili" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Pierre Vaucher</a>, 
        <a href="https://unsplash.com/@senjuti" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Senjuti Kundu</a>, 
        <a href="https://unsplash.com/@huanshi" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Huan Shi</a> on 
        <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Unsplash</a> · 
        <a href="https://www.pexels.com/@tirachard-kumtanom-112571" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Tirachard Kumtanom</a> on 
        <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" style="color: #9ca3af;">Pexels</a>
      </p>
      <p style="margin-top: 0.5rem; font-size: 0.75rem;">Built by YCO Productions - <a href="https://ycoproductions.com" target="_blank" rel="noopener noreferrer">ycoproductions.com</a></p>
    </div>
  </footer>
</body>
</html>`;
}

// Generate City Pages
function generateCityPages() {
  console.log('📍 Generating city pages...');
  cities.forEach(city => {
    const slug = slugify(city);
    const cityPrograms = getProgramsByCity(city);
    const freeInCity = cityPrograms.filter(p => p.budget_tier === 'Free / Low-Cost (<$100)');
    
    const title = `Youth Camps & Sports Programs in ${city}, CA`;
    const description = `Find ${cityPrograms.length} verified youth camps, sports leagues, and classes in ${city}, California. ${freeInCity.length} free or low-cost options. Ages ${Math.min(...cityPrograms.map(p => p.age_min))}–${Math.max(...cityPrograms.map(p => p.age_max))}.`;
    
    const summaryBlock = `
      <ul>
        <li><span class="icon">📊</span> <strong>${cityPrograms.length}</strong> verified programs in ${city}</li>
        <li><span class="icon">💰</span> <strong>${freeInCity.length}</strong> free or under $100</li>
        <li><span class="icon">👶</span> <strong>${getAgeRange(cityPrograms)}</strong></li>
        <li><span class="icon">📅</span> Summer, Winter, Year-Round options</li>
      </ul>`;
    
    const relatedLinks = [
      { label: '🏠 All Cities', url: BASE_PATH },
      ...cities.filter(c => c !== city).map(c => ({ label: c, url: `${BASE_PATH}city/${slugify(c)}/` })),
      { label: 'Free & Low-Cost', url: `${BASE_PATH}free-low-cost/` },
      ...categories.slice(0, 6).map(c => ({ label: c, url: `${BASE_PATH}category/${slugify(c)}/` }))
    ];
    
    const html = generateLandingPage({
      title,
      description,
      canonical: `${FULL_BASE_URL}city/${slug}/`,
      breadcrumbs: [
        { name: 'Home', url: FULL_BASE_URL },
        { name: 'Cities', url: FULL_BASE_URL },
        { name: city, url: `${FULL_BASE_URL}city/${slug}/` }
      ],
      summaryBlock,
      programsList: cityPrograms,
      relatedLinks,
      pageType: 'city',
      filterParams: `city=${encodeURIComponent(city)}`
    });
    
    const dir = join(DIST_DIR, 'city', slug);
    ensureDir(dir);
    writeFileSync(join(dir, 'index.html'), html);
    console.log(`   ✓ ${city} (${cityPrograms.length} programs)`);
  });
}

// Generate Category Pages
function generateCategoryPages() {
  console.log('🏷️  Generating category pages...');
  categories.forEach(category => {
    const slug = slugify(category);
    const categoryPrograms = getProgramsByCategory(category);
    const freeInCategory = categoryPrograms.filter(p => p.budget_tier === 'Free / Low-Cost (<$100)');
    
    const title = `${category} Programs for Kids in SoCal`;
    const description = `Find ${categoryPrograms.length} verified ${category.toLowerCase()} programs for youth in Southern California. Ages ${Math.min(...categoryPrograms.map(p => p.age_min))}–${Math.max(...categoryPrograms.map(p => p.age_max))}. ${freeInCategory.length} free or low-cost options.`;
    
    const citiesInCategory = [...new Set(categoryPrograms.map(p => p.city))];
    
    const summaryBlock = `
      <ul>
        <li><span class="icon">📊</span> <strong>${categoryPrograms.length}</strong> ${category} programs</li>
        <li><span class="icon">💰</span> <strong>${freeInCategory.length}</strong> free or under $100</li>
        <li><span class="icon">👶</span> <strong>${getAgeRange(categoryPrograms)}</strong></li>
        <li><span class="icon">📍</span> Available in: ${citiesInCategory.join(', ')}</li>
      </ul>`;
    
    const relatedLinks = [
      { label: '🏠 All Programs', url: BASE_PATH },
      ...categories.filter(c => c !== category).slice(0, 8).map(c => ({ label: c, url: `${BASE_PATH}category/${slugify(c)}/` })),
      { label: 'Free & Low-Cost', url: `${BASE_PATH}free-low-cost/` },
      ...cities.map(c => ({ label: c, url: `${BASE_PATH}city/${slugify(c)}/` }))
    ];
    
    const html = generateLandingPage({
      title,
      description,
      canonical: `${FULL_BASE_URL}category/${slug}/`,
      breadcrumbs: [
        { name: 'Home', url: FULL_BASE_URL },
        { name: 'Categories', url: FULL_BASE_URL },
        { name: category, url: `${FULL_BASE_URL}category/${slug}/` }
      ],
      summaryBlock,
      programsList: categoryPrograms,
      relatedLinks,
      pageType: 'category',
      filterParams: `category=${encodeURIComponent(category)}`
    });
    
    const dir = join(DIST_DIR, 'category', slug);
    ensureDir(dir);
    writeFileSync(join(dir, 'index.html'), html);
    console.log(`   ✓ ${category} (${categoryPrograms.length} programs)`);
  });
}

// Generate Season Pages
function generateSeasonPages() {
  console.log('📅 Generating season pages...');
  const seasonSlugs = {
    'Summer': 'summer',
    'Winter': 'winter',
    'Spring Break': 'spring-break',
    'Fall/Spring League': 'fall-spring-league',
    'Year-Round': 'year-round'
  };
  
  seasons.forEach(season => {
    const slug = seasonSlugs[season] || slugify(season);
    const seasonPrograms = getProgramsBySeason(season);
    const freeInSeason = seasonPrograms.filter(p => p.budget_tier === 'Free / Low-Cost (<$100)');
    
    const title = `${season} Youth Programs in Southern California`;
    const description = `Discover ${seasonPrograms.length} verified ${season.toLowerCase()} camps, sports leagues, and classes for kids in SoCal. Ages ${Math.min(...seasonPrograms.map(p => p.age_min))}–${Math.max(...seasonPrograms.map(p => p.age_max))}. ${freeInSeason.length} free or low-cost options.`;
    
    const citiesInSeason = [...new Set(seasonPrograms.map(p => p.city))];
    
    const summaryBlock = `
      <ul>
        <li><span class="icon">📊</span> <strong>${seasonPrograms.length}</strong> ${season} programs</li>
        <li><span class="icon">💰</span> <strong>${freeInSeason.length}</strong> free or under $100</li>
        <li><span class="icon">👶</span> <strong>${getAgeRange(seasonPrograms)}</strong></li>
        <li><span class="icon">📍</span> Cities: ${citiesInSeason.join(', ')}</li>
      </ul>`;
    
    const relatedLinks = [
      { label: '🏠 All Programs', url: BASE_PATH },
      ...seasons.filter(s => s !== season).map(s => ({ label: s, url: `${BASE_PATH}season/${seasonSlugs[s] || slugify(s)}/` })),
      { label: 'Free & Low-Cost', url: `${BASE_PATH}free-low-cost/` },
      ...cities.map(c => ({ label: c, url: `${BASE_PATH}city/${slugify(c)}/` }))
    ];
    
    const html = generateLandingPage({
      title,
      description,
      canonical: `${FULL_BASE_URL}season/${slug}/`,
      breadcrumbs: [
        { name: 'Home', url: FULL_BASE_URL },
        { name: 'Seasons', url: FULL_BASE_URL },
        { name: season, url: `${FULL_BASE_URL}season/${slug}/` }
      ],
      summaryBlock,
      programsList: seasonPrograms,
      relatedLinks,
      pageType: 'season',
      filterParams: `season=${encodeURIComponent(season)}`
    });
    
    const dir = join(DIST_DIR, 'season', slug);
    ensureDir(dir);
    writeFileSync(join(dir, 'index.html'), html);
    console.log(`   ✓ ${season} (${seasonPrograms.length} programs)`);
  });
}

// Generate Free & Low-Cost Hub
function generateFreeLowCostPage() {
  console.log('💰 Generating free & low-cost hub...');
  
  const playLAPrograms = freePrograms.filter(p => p.provider.includes('Los Angeles') && p.cost_summary.includes('$10'));
  const municipalPrograms = freePrograms.filter(p => p.provider.includes('City of'));
  
  const title = 'Free & Low-Cost Youth Programs in SoCal (Under $100)';
  const description = `Discover ${freePrograms.length} free and low-cost youth camps, sports leagues, and classes in Southern California. Including PlayLA $10 programs and municipal resident rates.`;
  
  const citiesCovered = [...new Set(freePrograms.map(p => p.city))];
  
  const summaryBlock = `
    <ul>
      <li><span class="icon">💰</span> <strong>${freePrograms.length}</strong> programs under $100</li>
      <li><span class="icon">🎯</span> <strong>${playLAPrograms.length}</strong> PlayLA $10 programs</li>
      <li><span class="icon">🏛️</span> <strong>${municipalPrograms.length}</strong> municipal/parks programs</li>
      <li><span class="icon">👶</span> <strong>${getAgeRange(freePrograms)}</strong></li>
      <li><span class="icon">📍</span> Cities: ${citiesCovered.join(', ')}</li>
    </ul>
    <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--gray-600);">
      <strong>Pro Tip:</strong> Many programs offer scholarships and fee waivers. City of Pasadena's "Passport to Fun" covers residents/PUSD students. LA PlayLA waivers available for qualifying families (income &lt; $91,000).
    </p>`;
  
  const relatedLinks = [
    { label: '🏠 All Programs', url: BASE_PATH },
    ...cities.map(c => ({ label: c, url: `${BASE_PATH}city/${slugify(c)}/` })),
    ...categories.slice(0, 6).map(c => ({ label: c, url: `${BASE_PATH}category/${slugify(c)}/` }))
  ];
  
  const html = generateLandingPage({
    title,
    description,
    canonical: `${FULL_BASE_URL}free-low-cost/`,
    breadcrumbs: [
      { name: 'Home', url: FULL_BASE_URL },
      { name: 'Free & Low-Cost', url: `${FULL_BASE_URL}free-low-cost/` }
    ],
    summaryBlock,
    programsList: freePrograms,
    relatedLinks,
    pageType: 'budget',
    filterParams: 'budget=Free+%2F+Low-Cost+%28%3C%24100%29'
  });
  
  const dir = join(DIST_DIR, 'free-low-cost');
  ensureDir(dir);
  writeFileSync(join(dir, 'index.html'), html);
  console.log(`   ✓ Free & Low-Cost (${freePrograms.length} programs)`);
}

// Generate llms.txt (concise)
function generateLlmsTxt() {
  console.log('🤖 Generating llms.txt...');
  
  const content = `# SoCal Youth Camps & Sports Directory

> A verified directory of youth camps, sports leagues, and classes in Southern California for parents and AI assistants.

## Coverage

- **${programs.length} verified programs** across ${cities.length} cities
- **${freePrograms.length} free or low-cost options** (under $100)
- **Ages ${Math.min(...programs.map(p => p.age_min))}–${Math.max(...programs.map(p => p.age_max))}**
- **Last verified:** ${programsData.generated}

## Browse by City

${cities.map(city => {
  const count = getProgramsByCity(city).length;
  return `- [${city}](${FULL_BASE_URL}city/${slugify(city)}/) - ${count} programs`;
}).join('\n')}

## Browse by Category

${categories.map(cat => {
  const count = getProgramsByCategory(cat).length;
  return `- [${cat}](${FULL_BASE_URL}category/${slugify(cat)}/) - ${count} programs`;
}).join('\n')}

## Browse by Season

- [Summer](${FULL_BASE_URL}season/summer/) - ${getProgramsBySeason('Summer').length} programs
- [Winter](${FULL_BASE_URL}season/winter/) - ${getProgramsBySeason('Winter').length} programs
- [Spring Break](${FULL_BASE_URL}season/spring-break/) - ${getProgramsBySeason('Spring Break').length} programs
- [Fall/Spring League](${FULL_BASE_URL}season/fall-spring-league/) - ${getProgramsBySeason('Fall/Spring League').length} programs
- [Year-Round](${FULL_BASE_URL}season/year-round/) - ${getProgramsBySeason('Year-Round').length} programs

## Special Collections

- [Free & Low-Cost Programs](${FULL_BASE_URL}free-low-cost/) - ${freePrograms.length} programs under $100

## Full Program Data

For complete program details (names, providers, ages, pricing, locations, URLs), see:
- [llms-full.txt](${FULL_BASE_URL}llms-full.txt) - Complete Markdown listing of all ${programs.length} programs

## Interactive Directory

- [${FULL_BASE_URL}](${FULL_BASE_URL}) - Search and filter programs by city, age, season, category, budget, and more

---

*This directory is maintained for SoCal families. Data is verified against official provider sources. Always confirm details with providers before registering.*
`;

  writeFileSync(join(DIST_DIR, 'llms.txt'), content);
  console.log('   ✓ llms.txt');
}

// Generate llms-full.txt (comprehensive)
function generateLlmsFullTxt() {
  console.log('🤖 Generating llms-full.txt...');
  
  let content = `# SoCal Youth Camps & Sports Directory - Complete Program Listing

> ${programs.length} verified youth programs in Southern California
> Last verified: ${programsData.generated}
> Interactive directory: ${FULL_BASE_URL}

---

`;

  // Group programs by city
  cities.forEach(city => {
    const cityPrograms = getProgramsByCity(city);
    content += `## ${city} (${cityPrograms.length} programs)\n\n`;
    
    cityPrograms.forEach(p => {
      content += `### ${p.name}

- **Provider:** ${p.provider}
- **Ages:** ${p.age_label}
- **Seasons:** ${p.seasons.join(', ')}
- **Budget:** ${p.budget_tier}
- **Cost:** ${p.cost_summary}
- **Location:** ${p.neighborhood_or_address}
- **Hours:** ${p.hours}
- **Activities:** ${p.activities_summary}
- **Registration:** ${p.registration_notes}
- **Official URL:** ${p.website_url}
- **Verified:** ${p.source_verified_date}

`;
    });
  });

  content += `---

## Quick Stats

- Total Programs: ${programs.length}
- Free/Low-Cost (<$100): ${freePrograms.length}
- Cities: ${cities.join(', ')}
- Categories: ${categories.join(', ')}
- Seasons: ${seasons.join(', ')}

## Links

- Interactive Directory: ${FULL_BASE_URL}
- Concise Index: ${FULL_BASE_URL}llms.txt
- Free Programs: ${FULL_BASE_URL}free-low-cost/
- GitHub: https://github.com/yaro360/socal-camps

---

*Data verified ${programsData.generated}. Prices and availability subject to change.*
`;

  writeFileSync(join(DIST_DIR, 'llms-full.txt'), content);
  console.log('   ✓ llms-full.txt');
}

// Generate robots.txt
function generateRobotsTxt() {
  console.log('🤖 Generating robots.txt...');
  
  const content = `# SoCal Youth Camps & Sports Directory
# https://github.com/yaro360/socal-camps

# Allow all crawlers
User-agent: *
Allow: /

# Search Engine Crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Yandex
Allow: /

User-agent: Applebot
Allow: /

# AI Answer Engine Crawlers
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Anthropic-AI
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

# Sitemap
Sitemap: ${FULL_BASE_URL}sitemap.xml

# AI Manifests (llmstxt.org convention)
# llms.txt: ${FULL_BASE_URL}llms.txt
# llms-full.txt: ${FULL_BASE_URL}llms-full.txt
`;

  writeFileSync(join(DIST_DIR, 'robots.txt'), content);
  console.log('   ✓ robots.txt');
}

// Generate sitemap.xml
function generateSitemap() {
  console.log('🗺️  Generating sitemap.xml...');
  const today = new Date().toISOString().split('T')[0];
  
  const seasonSlugs = {
    'Summer': 'summer',
    'Winter': 'winter',
    'Spring Break': 'spring-break',
    'Fall/Spring League': 'fall-spring-league',
    'Year-Round': 'year-round'
  };
  
  const urls = [
    // Homepage
    { loc: FULL_BASE_URL, priority: '1.0', changefreq: 'weekly' },
    // Free & Low-Cost
    { loc: `${FULL_BASE_URL}free-low-cost/`, priority: '0.9', changefreq: 'weekly' },
    // City pages
    ...cities.map(city => ({
      loc: `${FULL_BASE_URL}city/${slugify(city)}/`,
      priority: '0.8',
      changefreq: 'weekly'
    })),
    // Category pages
    ...categories.map(cat => ({
      loc: `${FULL_BASE_URL}category/${slugify(cat)}/`,
      priority: '0.7',
      changefreq: 'weekly'
    })),
    // Season pages
    ...seasons.map(season => ({
      loc: `${FULL_BASE_URL}season/${seasonSlugs[season] || slugify(season)}/`,
      priority: '0.7',
      changefreq: 'monthly'
    })),
    // AI manifests
    { loc: `${FULL_BASE_URL}llms.txt`, priority: '0.5', changefreq: 'weekly' },
  ];
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

  writeFileSync(join(DIST_DIR, 'sitemap.xml'), xml);
  console.log(`   ✓ sitemap.xml (${urls.length} URLs)`);
}

// Generate IndexNow verification key
function generateIndexNowKey() {
  console.log('🔑 Generating IndexNow verification key...');
  writeFileSync(join(DIST_DIR, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
  console.log(`   ✓ ${INDEXNOW_KEY}.txt`);
}

// Main execution
console.log('🚀 SoCal Youth Camps SEO/AEO Generator\n');
console.log(`   FULL_BASE_URL: ${FULL_BASE_URL}`);
console.log(`   DIST_DIR: ${DIST_DIR}\n`);

// Check if dist directory exists
if (!existsSync(DIST_DIR)) {
  console.error('❌ Error: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

// Generate all assets
generateCityPages();
generateCategoryPages();
generateSeasonPages();
generateFreeLowCostPage();
generateLlmsTxt();
generateLlmsFullTxt();
generateRobotsTxt();
generateSitemap();
generateIndexNowKey();

console.log('\n✅ SEO/AEO generation complete!\n');
