import { useState } from 'react';
import { Hero, Filters, ProgramCard, ProgramModal, ParentHighlights } from './components';
import { Footer } from './components/Footer';
import { FaqSection } from './components/FaqSection';
import { useFilteredPrograms, useCityCounts, getCategories, useUrlParams } from './hooks/usePrograms';
import type { FilterState, Program, ProgramsData } from './types';
import programsData from './data/programs.json';

const data = programsData as ProgramsData;

const initialFilters: FilterState = {
  search: '',
  city: 'All',
  age: null,
  season: 'All',
  category: 'All',
  skillLevel: 'All',
  budgetTier: 'All',
  sortBy: 'name',
};

export default function App() {
  const [filters, setFilters] = useUrlParams(initialFilters);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const programs = data.programs;
  const categories = getCategories(programs);
  const filteredPrograms = useFilteredPrograms(programs, filters);
  const cityCounts = useCityCounts(programs, filters);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Hero programs={programs} />
      
      <ParentHighlights />
      
      <Filters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        cityCounts={cityCounts}
        resultCount={filteredPrograms.length}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {filteredPrograms.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No programs found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={() => setFilters(initialFilters)}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPrograms.map(program => (
              <ProgramCard
                key={program.id}
                program={program}
                onClick={() => setSelectedProgram(program)}
              />
            ))}
          </div>
        )}
      </main>

      <FaqSection />

      <Footer />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </div>
  );
}
