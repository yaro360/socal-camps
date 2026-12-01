import type { Program } from '../types';
import { useEffect } from 'react';

interface ProgramModalProps {
  program: Program | null;
  onClose: () => void;
}

export function ProgramModal({ program, onClose }: ProgramModalProps) {
  useEffect(() => {
    if (program) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [program]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!program) return null;

  const budgetBadgeClass = getBudgetBadgeClass(program.budget_tier);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-start justify-center p-4 pt-10 pb-20">
        <div 
          className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 p-4 sm:p-6 rounded-t-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                  {program.name}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {program.provider}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 space-y-6">
            {/* Quick info badges */}
            <div className="flex flex-wrap gap-2">
              <span className={`badge ${budgetBadgeClass}`}>
                {program.budget_tier}
              </span>
              <span className="badge badge-skill">
                {program.skill_level}
              </span>
              <span className="badge bg-gray-100 text-gray-700">
                {program.age_label}
              </span>
            </div>

            {/* Location */}
            <Section title="Location">
              <div className="space-y-1">
                <p className="font-medium text-gray-900">
                  {program.city}
                  {program.zip_code && program.zip_code !== 'Various' && program.zip_code !== 'Citywide' && (
                    <span className="text-gray-500 font-normal"> {program.zip_code}</span>
                  )}
                </p>
                <p className="text-sm text-gray-600">{program.neighborhood_or_address}</p>
                {program.serves_cities.length > 0 && (
                  <p className="text-xs text-gray-500">
                    Serves: {program.serves_cities.join(', ')}
                  </p>
                )}
              </div>
            </Section>

            {/* Categories & Seasons */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Section title="Activities">
                <div className="flex flex-wrap gap-1.5">
                  {program.categories.map(cat => (
                    <span key={cat} className="text-sm px-2.5 py-1 bg-orange-50 text-orange-700 rounded-lg">
                      {cat}
                    </span>
                  ))}
                </div>
              </Section>
              <Section title="Seasons">
                <div className="flex flex-wrap gap-1.5">
                  {program.seasons.map(season => (
                    <span key={season} className="text-sm px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg">
                      {season}
                    </span>
                  ))}
                </div>
              </Section>
            </div>

            {/* Hours */}
            {program.hours && (
              <Section title="Hours & Schedule">
                <p className="text-sm text-gray-600">{program.hours}</p>
              </Section>
            )}

            {/* Pricing */}
            <Section title="Pricing">
              <p className="text-sm text-gray-600 whitespace-pre-wrap">{program.cost_summary}</p>
            </Section>

            {/* Activities Summary */}
            {program.activities_summary && (
              <Section title="What to Expect">
                <p className="text-sm text-gray-600">{program.activities_summary}</p>
              </Section>
            )}

            {/* Registration Notes */}
            {program.registration_notes && (
              <Section title="Registration & Notes">
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{program.registration_notes}</p>
              </Section>
            )}

            {/* Data verification */}
            <div className="text-xs text-gray-400 pt-4 border-t border-gray-100">
              <p>Verified: {program.source_verified_date}</p>
              <p>Source: {program.data_source}</p>
              {program.data_basis && <p>Basis: {program.data_basis}</p>}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 sm:p-6 rounded-b-2xl">
            <a
              href={program.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Visit Official Website →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>
      {children}
    </div>
  );
}

function getBudgetBadgeClass(tier: string): string {
  switch (tier) {
    case 'Free / Low-Cost (<$100)':
      return 'badge-free';
    case 'Mid-Range ($100–$350/wk)':
      return 'badge-mid';
    case 'Premium ($350+/wk)':
      return 'badge-premium';
    default:
      return 'badge-varies';
  }
}
