import type { Program } from '../types';

interface ProgramCardProps {
  program: Program;
  onClick: () => void;
}

export function ProgramCard({ program, onClick }: ProgramCardProps) {
  const budgetBadgeClass = getBudgetBadgeClass(program.budget_tier);

  return (
    <article
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg hover:border-orange-300 transition-all duration-200 cursor-pointer flex flex-col h-full"
    >
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2">
            {program.name}
          </h3>
        </div>

        {/* Provider */}
        <p className="text-xs text-gray-500 mb-2 line-clamp-1">
          {program.provider}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-gray-600 mb-3">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="font-medium">{program.city}</span>
          {program.zip_code && program.zip_code !== 'Various' && program.zip_code !== 'Citywide' && (
            <span className="text-gray-400">• {program.zip_code}</span>
          )}
        </div>

        {/* Age and Skill */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="badge bg-gray-100 text-gray-700">
            {program.age_label}
          </span>
          <span className="badge badge-skill">
            {program.skill_level}
          </span>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-1 mb-3">
          {program.categories.slice(0, 3).map(cat => (
            <span key={cat} className="text-xs px-2 py-0.5 bg-orange-50 text-orange-700 rounded">
              {cat}
            </span>
          ))}
          {program.categories.length > 3 && (
            <span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-500 rounded">
              +{program.categories.length - 3}
            </span>
          )}
        </div>

        {/* Seasons */}
        <div className="text-xs text-gray-500 mb-3">
          <span className="font-medium">Seasons:</span>{' '}
          {program.seasons.join(', ')}
        </div>

        {/* Hours */}
        {program.hours && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-2">
            <span className="font-medium">Hours:</span> {program.hours}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-gray-100 mt-auto">
        <div className="flex items-center justify-between">
          <span className={`badge ${budgetBadgeClass}`}>
            {program.budget_tier}
          </span>
          <span className="text-xs text-orange-600 font-medium">View Details →</span>
        </div>
        {program.cost_summary && (
          <p className="text-xs text-gray-500 mt-2 line-clamp-2">
            {program.cost_summary}
          </p>
        )}
      </div>
    </article>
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
