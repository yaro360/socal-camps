import { useMemo } from 'react';
import type { Program, FilterState, City } from '../types';

const BUDGET_TIER_ORDER: Record<string, number> = {
  'Free / Low-Cost (<$100)': 0,
  'Varies': 1,
  'Mid-Range ($100–$350/wk)': 2,
  'Premium ($350+/wk)': 3,
};

export function useFilteredPrograms(programs: Program[], filters: FilterState) {
  return useMemo(() => {
    let filtered = [...programs];

    // Search filter
    if (filters.search.trim()) {
      const searchLower = filters.search.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.provider.toLowerCase().includes(searchLower) ||
        p.zip_code.toLowerCase().includes(searchLower) ||
        p.zip_codes.some(z => z.includes(searchLower)) ||
        p.neighborhood_or_address.toLowerCase().includes(searchLower) ||
        p.categories.some(c => c.toLowerCase().includes(searchLower)) ||
        p.activities_summary.toLowerCase().includes(searchLower)
      );
    }

    // City filter
    if (filters.city !== 'All') {
      filtered = filtered.filter(p => p.city === filters.city);
    }

    // Age filter
    if (filters.age !== null) {
      filtered = filtered.filter(p => 
        filters.age! >= p.age_min && filters.age! <= p.age_max
      );
    }

    // Season filter
    if (filters.season !== 'All') {
      filtered = filtered.filter(p => p.seasons.includes(filters.season));
    }

    // Category filter
    if (filters.category !== 'All') {
      filtered = filtered.filter(p => p.categories.includes(filters.category));
    }

    // Skill level filter
    if (filters.skillLevel !== 'All') {
      filtered = filtered.filter(p => p.skill_level === filters.skillLevel);
    }

    // Budget tier filter
    if (filters.budgetTier !== 'All') {
      filtered = filtered.filter(p => p.budget_tier === filters.budgetTier);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'city':
          return a.city.localeCompare(b.city) || a.name.localeCompare(b.name);
        case 'cost':
          const aOrder = BUDGET_TIER_ORDER[a.budget_tier] ?? 2;
          const bOrder = BUDGET_TIER_ORDER[b.budget_tier] ?? 2;
          return aOrder - bOrder || a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [programs, filters]);
}

export function useCityCounts(programs: Program[], filters: Omit<FilterState, 'city'>) {
  return useMemo(() => {
    const counts: Record<string, number> = { 'All': 0 };

    programs.forEach(p => {
      let matches = true;
      
      if (filters.search.trim()) {
        const searchLower = filters.search.toLowerCase().trim();
        matches = matches && (
          p.name.toLowerCase().includes(searchLower) ||
          p.provider.toLowerCase().includes(searchLower) ||
          p.zip_code.toLowerCase().includes(searchLower) ||
          p.zip_codes.some(z => z.includes(searchLower)) ||
          p.neighborhood_or_address.toLowerCase().includes(searchLower) ||
          p.categories.some(c => c.toLowerCase().includes(searchLower)) ||
          p.activities_summary.toLowerCase().includes(searchLower)
        );
      }

      if (filters.age !== null) {
        matches = matches && (filters.age >= p.age_min && filters.age <= p.age_max);
      }

      if (filters.season !== 'All') {
        matches = matches && p.seasons.includes(filters.season);
      }

      if (filters.category !== 'All') {
        matches = matches && p.categories.includes(filters.category);
      }

      if (filters.skillLevel !== 'All') {
        matches = matches && p.skill_level === filters.skillLevel;
      }

      if (filters.budgetTier !== 'All') {
        matches = matches && p.budget_tier === filters.budgetTier;
      }

      if (matches) {
        counts['All']++;
        counts[p.city] = (counts[p.city] || 0) + 1;
      }
    });

    const sortedCities = Object.keys(counts)
      .filter(c => c !== 'All')
      .sort((a, b) => counts[b] - counts[a]);

    const cities: City[] = ['All', ...sortedCities];

    return { cities, counts };
  }, [programs, filters]);
}

export function getCategories(programs: Program[]): string[] {
  const categories = new Set<string>();
  programs.forEach(p => p.categories.forEach(c => categories.add(c)));
  return ['All', ...Array.from(categories).sort()];
}

export function getStats(programs: Program[]) {
  const freeOrLowCost = programs.filter(p => p.budget_tier === 'Free / Low-Cost (<$100)').length;
  const zipCodes = new Set<string>();
  const cities = new Set<string>();
  programs.forEach(p => {
    if (p.zip_code && p.zip_code !== 'Various' && p.zip_code !== 'Citywide') {
      zipCodes.add(p.zip_code);
    }
    p.zip_codes.forEach(z => zipCodes.add(z));
    if (p.city) {
      cities.add(p.city);
    }
  });
  
  return {
    totalPrograms: programs.length,
    freeOrLowCost,
    zipCodesCount: zipCodes.size,
    cityCount: cities.size,
  };
}
