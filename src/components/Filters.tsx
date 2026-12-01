import type { FilterState, City, Season, BudgetTier, SkillLevel } from '../types';

interface FiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  categories: string[];
  cityCounts: { cities: City[]; counts: Record<City, number> };
  resultCount: number;
}

const SEASONS: Season[] = ['All', 'Summer', 'Winter', 'Spring Break', 'Fall/Spring League', 'Year-Round'];
const BUDGET_TIERS: BudgetTier[] = ['All', 'Free / Low-Cost (<$100)', 'Mid-Range ($100–$350/wk)', 'Premium ($350+/wk)', 'Varies'];
const SKILL_LEVELS: SkillLevel[] = ['All', 'All Levels', 'Beginner / Rec', 'Intermediate', 'Competitive / Club'];
const AGE_GROUPS = [
  { label: 'Toddler (2-4)', min: 2, max: 4 },
  { label: 'PreK-K (4-6)', min: 4, max: 6 },
  { label: 'Elem (6-10)', min: 6, max: 10 },
  { label: 'Tween (10-13)', min: 10, max: 13 },
  { label: 'Teen (13-17)', min: 13, max: 17 },
];

export function Filters({ filters, setFilters, categories, cityCounts, resultCount }: FiltersProps) {
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      city: 'All',
      age: null,
      season: 'All',
      category: 'All',
      skillLevel: 'All',
      budgetTier: 'All',
      sortBy: 'name',
    });
  };

  const hasActiveFilters = 
    filters.search || 
    filters.city !== 'All' || 
    filters.age !== null || 
    filters.season !== 'All' || 
    filters.category !== 'All' || 
    filters.skillLevel !== 'All' || 
    filters.budgetTier !== 'All';

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Search bar */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search programs, providers, zip codes, sports..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-900 placeholder-gray-400"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* City tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {cityCounts.cities.map(city => (
            <button
              key={city}
              onClick={() => updateFilter('city', city)}
              className={`filter-btn ${filters.city === city ? 'filter-btn-active' : 'filter-btn-inactive'}`}
            >
              {city} <span className="ml-1 opacity-75">({cityCounts.counts[city]})</span>
            </button>
          ))}
        </div>

        {/* Filter row 1: Age */}
        <div className="mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-gray-700 mr-2">Age:</span>
            <input
              type="number"
              min={1}
              max={17}
              placeholder="Enter age"
              value={filters.age ?? ''}
              onChange={(e) => updateFilter('age', e.target.value ? parseInt(e.target.value) : null)}
              className="w-24 px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
            <span className="text-gray-400 mx-1">or</span>
            {AGE_GROUPS.map(group => (
              <button
                key={group.label}
                onClick={() => updateFilter('age', Math.floor((group.min + group.max) / 2))}
                className={`filter-btn text-xs ${
                  filters.age !== null && filters.age >= group.min && filters.age <= group.max
                    ? 'filter-btn-active'
                    : 'filter-btn-inactive'
                }`}
              >
                {group.label}
              </button>
            ))}
            {filters.age !== null && (
              <button
                onClick={() => updateFilter('age', null)}
                className="text-xs text-gray-500 hover:text-gray-700 ml-1"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter row 2: Dropdowns */}
        <div className="flex flex-wrap gap-3 mb-4">
          <FilterSelect
            label="Season"
            value={filters.season}
            options={SEASONS}
            onChange={(v) => updateFilter('season', v as Season)}
          />
          <FilterSelect
            label="Category"
            value={filters.category}
            options={categories}
            onChange={(v) => updateFilter('category', v)}
          />
          <FilterSelect
            label="Skill Level"
            value={filters.skillLevel}
            options={SKILL_LEVELS}
            onChange={(v) => updateFilter('skillLevel', v as SkillLevel)}
          />
          <FilterSelect
            label="Budget"
            value={filters.budgetTier}
            options={BUDGET_TIERS}
            onChange={(v) => updateFilter('budgetTier', v as BudgetTier)}
          />
          <FilterSelect
            label="Sort By"
            value={filters.sortBy}
            options={['name', 'city', 'cost'] as const}
            optionLabels={{ name: 'Name A–Z', city: 'City', cost: 'Lowest Cost First' }}
            onChange={(v) => updateFilter('sortBy', v as FilterState['sortBy'])}
          />
        </div>

        {/* Results count and reset */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{resultCount}</span> programs
          </div>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface FilterSelectProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  optionLabels?: Record<T, string>;
  onChange: (value: T) => void;
}

function FilterSelect<T extends string>({ label, value, options, optionLabels, onChange }: FilterSelectProps<T>) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-gray-700 whitespace-nowrap">{label}:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white min-w-[140px]"
      >
        {options.map(opt => (
          <option key={opt} value={opt}>
            {optionLabels?.[opt] ?? opt}
          </option>
        ))}
      </select>
    </div>
  );
}
