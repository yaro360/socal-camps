export function ParentHighlights() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-blue-50 border-y border-green-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">💡</span>
          Parent Tips & Upcoming Deadlines
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Low-cost spotlight */}
          <HighlightCard
            icon="💚"
            title="Low-Cost & Scholarship Options"
            items={[
              <><strong>PlayLA ($10)</strong> – 40+ sports at 88 LA rec centers. Waivers available for qualifying families.</>,
              <><strong>Pasadena PRCS</strong> – Residents/PUSD students pay $10–$75 for most programs. Ask about <em>Passport to Fun</em> scholarships: (626) 744-6500.</>,
              <><strong>Boys & Girls Clubs</strong> – Financial aid always available. No child turned away for cost.</>,
              <><strong>AYSO</strong> – Pay-what-you-can available for soccer registration.</>,
            ]}
          />

          {/* Deadlines */}
          <HighlightCard
            icon="📅"
            title="Dec 2026 – Jan 2027 Deadlines"
            items={[
              <><strong>Dec 15</strong> – Pasadena PRCS winter swim lessons (residents)</>,
              <><strong>Dec 22</strong> – Pasadena PRCS winter swim (non-residents)</>,
              <><strong>Dec 31</strong> – AYSO Winter Stars 80% refund cutoff</>,
              <><strong>Jan 3, 2027</strong> – Pasadena Little League early rate ($100 vs $150)</>,
              <><strong>Jan 5, 2027</strong> – Los Feliz AYSO Spring early rate ($300 vs $350)</>,
              <><strong>Jan 16, 2027</strong> – West Pasadena Little League registration closes</>,
              <><strong>Jan 24, 2027</strong> – Pasadena Youth Basketball registration closes</>,
            ]}
          />

          {/* Altadena / Fire recovery */}
          <HighlightCard
            icon="🏕️"
            title="Altadena Park Updates (Post-Eaton Fire)"
            items={[
              <><strong>Loma Alta Park</strong> – Reopened May 2025. Tiny Tots, after-school, and summer programs running.</>,
              <><strong>Farnsworth Park</strong> – Groundbreaking Nov 2026 (Dodgers Dreamfields). Baseball fields currently closed.</>,
              <><strong>Charles White Park</strong> – Groundbreaking Oct 2026. Reopening TBA.</>,
              <>Fire-affected families: Armory Center for the Arts offers full financial aid for San Gabriel residents.</>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}

interface HighlightCardProps {
  icon: string;
  title: string;
  items: React.ReactNode[];
}

function HighlightCard({ icon, title, items }: HighlightCardProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span className="text-xl">{icon}</span>
        {title}
      </h3>
      <ul className="space-y-2 text-sm text-gray-600">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-orange-400 flex-shrink-0">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
