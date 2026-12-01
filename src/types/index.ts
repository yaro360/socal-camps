export interface Program {
  id: string;
  name: string;
  provider: string;
  city: string;
  zip_code: string;
  zip_codes: string[];
  neighborhood_or_address: string;
  serves_cities: string[];
  categories: string[];
  seasons: string[];
  age_min: number;
  age_max: number;
  age_label: string;
  skill_level: string;
  cost_summary: string;
  budget_tier: string;
  hours: string;
  activities_summary: string;
  registration_notes: string;
  website_url: string;
  source_verified_date: string;
  data_source: string;
  data_basis: string;
  url_status: string;
}

export interface ProgramsData {
  title: string;
  generated: string;
  program_count: number;
  by_city: Record<string, number>;
  by_category: Record<string, number>;
  by_budget_tier: Record<string, number>;
  by_season: Record<string, number>;
  by_skill_level: Record<string, number>;
  zip_codes_covered: string[];
  notes: string[];
  programs: Program[];
}

export type City = 'All' | 'Pasadena' | 'Altadena' | 'Los Angeles';
export type Season = 'All' | 'Summer' | 'Winter' | 'Spring Break' | 'Fall/Spring League' | 'Year-Round';
export type BudgetTier = 'All' | 'Free / Low-Cost (<$100)' | 'Mid-Range ($100–$350/wk)' | 'Premium ($350+/wk)' | 'Varies';
export type SkillLevel = 'All' | 'All Levels' | 'Beginner / Rec' | 'Intermediate' | 'Competitive / Club';

export interface FilterState {
  search: string;
  city: City;
  age: number | null;
  season: Season;
  category: string;
  skillLevel: SkillLevel;
  budgetTier: BudgetTier;
  sortBy: 'name' | 'city' | 'cost';
}
