# SoCal Youth Camps & Sports Guide

A fast, parent-friendly directory of youth camps, sports leagues, and classes in Southern California. Built with Vite + React + TypeScript + Tailwind CSS.

🌐 **Live Site**: [https://yaro360.github.io/socal-camps/](https://yaro360.github.io/socal-camps/)

## Features

- **50+ Verified Programs** across Pasadena, Altadena, and Los Angeles
- **Instant Search & Filtering** by city, age, season, category, skill level, and budget
- **Mobile-First Design** that looks great on phones and desktops
- **Parent Highlights** with low-cost options, scholarships, and upcoming deadlines
- **100% Static** – no backend required, works seamlessly on GitHub Pages

## Tech Stack

- [Vite](https://vitejs.dev/) – Fast build tool
- [React 18](https://react.dev/) – UI library
- [TypeScript](https://www.typescriptlang.org/) – Type safety
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first styling

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type check
npx tsc --noEmit

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### GitHub Pages (Default)

The site auto-deploys to GitHub Pages on every push to `main` via the included GitHub Actions workflow.

**To enable GitHub Pages:**

1. Go to your repo's **Settings** → **Pages**
2. Under "Build and deployment", set **Source** to **GitHub Actions**
3. Push to `main` – the site will deploy to `https://yaro360.github.io/socal-camps/`

### Custom Domain (GoDaddy)

To use a custom domain:

1. In GitHub repo settings → Pages → Custom domain, enter your domain
2. Add a CNAME record in GoDaddy DNS pointing to `yaro360.github.io`
3. Set the `VITE_BASE_PATH` environment variable to `/` before building:
   ```bash
   VITE_BASE_PATH='/' npm run build
   ```
   Or update the GitHub Actions workflow to include the env var.

## Adding Programs

Program data lives in `src/data/programs.json`. To add a new program:

1. Add an entry to the `programs` array with all required fields
2. Update the counts in `by_city`, `by_category`, `by_budget_tier`, `by_season`, `by_skill_level`
3. Add any new zip codes to `zip_codes_covered`
4. Run `npm run build` to verify no errors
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

## Expanding to More Cities

See `docs/scaling-sources.md` for the repeatable data sources and pipeline recommendations for adding new Southern California cities.

## License

MIT
