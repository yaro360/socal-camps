# SoCal Youth Camps & Sports Directory

A fast, parent-friendly directory of youth camps, sports leagues, and classes in Southern California. Built with Vite + React + TypeScript + Tailwind CSS.

🌐 **Live Site**: [https://yaro360.github.io/socal-camps/](https://yaro360.github.io/socal-camps/)

## Features

- **214 Verified Programs** across 27 Southern California cities
- **29 Free or Low-Cost Options** (under $100) including PlayLA $10 leagues
- **Instant Search & Filtering** by city, age, season, category, skill level, and budget
- **Mobile-First Design** that looks great on phones and desktops
- **Parent Highlights** with low-cost options, scholarships, and upcoming deadlines
- **FAQ Section** answering common parent questions
- **100% Static** – no backend required, works seamlessly on GitHub Pages

## SEO & AEO Features

This directory is fully optimized for both traditional search engines and AI answer engines:

### Search Engine Optimization (SEO)
- **Static Landing Pages** for every city, category, and season with unique meta tags
- **Comprehensive JSON-LD** structured data (WebSite, Dataset, ItemList, FAQPage)
- **XML Sitemap** at `/sitemap.xml` with all pages
- **robots.txt** allowing all major crawlers
- **Open Graph & Twitter Cards** for social sharing
- **Canonical URLs** on all pages

### Answer Engine Optimization (AEO)
- **llms.txt** - Concise AI manifest following [llmstxt.org](https://llmstxt.org) convention
- **llms-full.txt** - Complete program listing for AI ingestion
- **Quick Answer Blocks** on landing pages optimized for AI extraction
- **IndexNow Verification** for instant Bing/DuckDuckGo indexing
- Support for AI crawlers: GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google AI

### Landing Pages Generated
- `/city/pasadena/`, `/city/los-angeles/`, `/city/thousand-oaks/`, `/city/catalina-island/`, and landing pages for all 27 cities
- `/category/day-camp/`, `/category/soccer/`, `/category/basketball/`, etc.
- `/season/summer/`, `/season/winter/`, `/season/spring-break/`, etc.
- `/free-low-cost/` - All programs under $100

## Tech Stack

- [Vite](https://vitejs.dev/) – Fast build tool
- [React 19](https://react.dev/) – UI library
- [TypeScript](https://www.typescriptlang.org/) – Type safety
- [Tailwind CSS v4](https://tailwindcss.com/) – Utility-first styling

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type check
npx tsc --noEmit

# Build for production (includes SEO/AEO generation)
npm run build

# Preview production build
npm run preview
```

## URL Configuration

The site supports two environment variables for URL configuration:

| Variable | Default | Description |
|----------|---------|-------------|
| `SITE_URL` | `https://yaro360.github.io/socal-camps` | Full URL without trailing slash |
| `VITE_BASE_PATH` | `/socal-camps/` | Base path with trailing slash |

These are used to generate canonical URLs, sitemap entries, and OG tags.

## Deployment

### GitHub Pages (Default)

The site auto-deploys to GitHub Pages on every push to `main` via the included GitHub Actions workflow.

**To enable GitHub Pages:**

1. Go to your repo's **Settings** → **Pages**
2. Under "Build and deployment", set **Source** to **GitHub Actions**
3. Push to `main` – the site will deploy to `https://yaro360.github.io/socal-camps/`

### Custom Domain Deployment

To use a custom domain (e.g., `yourdomain.com`):

1. **Update environment variables** in your build/CI:
   ```bash
   SITE_URL='https://yourdomain.com' VITE_BASE_PATH='/' npm run build
   ```

2. **Create a CNAME file** in `public/`:
   ```bash
   echo "yourdomain.com" > public/CNAME
   ```

3. **Configure DNS** at your registrar:
   - For apex domain: Add `A` records pointing to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - For `www` subdomain: Add `CNAME` record pointing to `yaro360.github.io`

4. **Enable HTTPS** in GitHub repo settings → Pages → Enforce HTTPS

5. **Update GitHub Actions** workflow to set environment variables:
   ```yaml
   env:
     SITE_URL: https://yourdomain.com
     VITE_BASE_PATH: /
   ```

### IndexNow Ping (Optional)

After deploying to a new domain, ping IndexNow to request immediate indexing:

```bash
curl "https://www.bing.com/indexnow?url=https://yourdomain.com/&key=7a9c4e2f8b1d6053a2e9c7f4b8d10635"
```

## Project Structure

```
socal-camps/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── og-image.svg          # Social preview image
├── scripts/
│   └── generate-seo.mjs      # SEO/AEO build script
├── src/
│   ├── components/
│   │   ├── Filters.tsx
│   │   ├── Footer.tsx        # With browse links grid
│   │   ├── FaqSection.tsx    # Collapsible FAQ
│   │   ├── Hero.tsx
│   │   ├── ParentHighlights.tsx
│   │   ├── ProgramCard.tsx
│   │   └── ProgramModal.tsx
│   ├── data/
│   │   └── programs.json     # All program data
│   ├── hooks/
│   │   └── usePrograms.ts    # Filtering + URL params
│   └── types/
│       └── index.ts
├── docs/
│   └── scaling-sources.md
└── index.html                 # SEO meta tags + JSON-LD
```

## Adding Programs

Program data lives in `src/data/programs.json`. To add a new program:

1. Add an entry to the `programs` array with all required fields
2. Update the counts in `by_city`, `by_category`, `by_budget_tier`, `by_season`, `by_skill_level`
3. Add any new zip codes to `zip_codes_covered`
4. Run `npm run build` to verify no errors and regenerate SEO assets
5. Commit and push

### Program Schema

```typescript
{
  id: string;              // Unique identifier (e.g., "pas-prcs-summer-camps")
  name: string;            // Program name
  provider: string;        // Organization name
  city: string;            // "Pasadena" | "Altadena" | "Los Angeles"
  zip_code: string;        // Primary zip code
  zip_codes: string[];     // All served zip codes
  neighborhood_or_address: string;
  serves_cities: string[];
  categories: string[];    // e.g., ["Day Camp", "Multi-Sport", "Arts"]
  seasons: string[];       // e.g., ["Summer", "Winter"]
  age_min: number;
  age_max: number;
  age_label: string;       // Human-readable, e.g., "Ages 5–12"
  skill_level: string;     // "All Levels" | "Beginner / Rec" | "Intermediate" | "Competitive / Club"
  cost_summary: string;    // Pricing details
  budget_tier: string;     // "Free / Low-Cost (<$100)" | "Mid-Range ($100–$350/wk)" | "Premium ($350+/wk)" | "Varies"
  hours: string;
  activities_summary: string;
  registration_notes: string;
  website_url: string;
  source_verified_date: string;  // "YYYY-MM-DD"
  data_source: string;
  data_basis: string;
  url_status: string;
}
```

## URL Query Parameters

The interactive directory supports URL query parameters for shareable filtered views:

| Parameter | Example | Description |
|-----------|---------|-------------|
| `city` | `?city=Pasadena` | Filter by city |
| `season` | `?season=Summer` | Filter by season |
| `category` | `?category=Soccer` | Filter by category |
| `budget` | `?budget=Free+%2F+Low-Cost+%28%3C%24100%29` | Filter by budget tier |
| `q` | `?q=swimming` | Search query |
| `age` | `?age=8` | Filter by age |

Parameters can be combined: `?city=Pasadena&season=Summer&age=10`

## Expanding to More Cities

See `docs/scaling-sources.md` for the repeatable data sources and pipeline recommendations for adding new Southern California cities.

## AI/LLM Integration

The directory provides two machine-readable manifests:

- **`/llms.txt`** - Concise index with links to all landing pages
- **`/llms-full.txt`** - Complete program data in Markdown format

These follow the [llmstxt.org](https://llmstxt.org) convention and are designed for AI answer engines like ChatGPT Search, Perplexity, Claude, and Google AI Overviews.

## License

MIT
