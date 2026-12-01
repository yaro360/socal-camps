import { getStats } from '../hooks/usePrograms';
import type { Program } from '../types';

interface HeroProps {
  programs: Program[];
}

export function Hero({ programs }: HeroProps) {
  const stats = getStats(programs);

  return (
    <section className="bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-400 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          Southern California
          <span className="block text-yellow-200">Youth Camps & Sports Guide</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
          {stats.totalPrograms} verified programs across {stats.cityCount} Greater LA & San Gabriel Valley cities — 
          filter by city, age, season, budget, and more. All programs verified December 2026.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-8">
          <StatBadge 
            value={stats.totalPrograms} 
            label="Verified Programs" 
            icon="📋"
          />
          <StatBadge 
            value={stats.cityCount} 
            label="Cities Covered" 
            icon="🏙️"
          />
          <StatBadge 
            value={stats.freeOrLowCost} 
            label="Free / Under $100" 
            icon="💚"
          />
        </div>

        <div className="text-sm text-orange-100 opacity-90">
          Greater Los Angeles & San Gabriel Valley
        </div>
      </div>
    </section>
  );
}

function StatBadge({ value, label, icon }: { value: number; label: string; icon: string }) {
  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-xl px-5 py-3 min-w-[140px]">
      <div className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-2">
        <span>{icon}</span>
        <span>{value}</span>
      </div>
      <div className="text-xs sm:text-sm text-orange-100 mt-1">{label}</div>
    </div>
  );
}
