export function ParentHighlights() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-blue-50 border-y border-green-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">💡</span>
          Parent Tips & Upcoming Registration Windows
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Low-cost spotlight */}
          <HighlightCard
            icon="💚"
            title="Free & Low-Cost Options Across LA"
            items={[
              <><strong>PlayLA ($10)</strong> – 40+ sports at 88 LA rec centers. Waivers available for qualifying families.</>,
              <><strong>Municipal Rec Camps</strong> – Pasadena, Glendale, Burbank, Arcadia & more offer resident rates from $10–$100/week. Check each city's Parks & Rec for scholarships.</>,
              <><strong>Boys & Girls Clubs</strong> – Pasadena, Burbank, and SGV locations. Financial aid always available.</>,
              <><strong>YMCA LA</strong> – Sliding-scale fees and Open Doors financial assistance at all branches.</>,
              <><strong>AYSO Soccer</strong> – Pay-what-you-can available. Regions in Pasadena, Glendale, Burbank, Arcadia and more.</>,
            ]}
          />

          {/* Summer/Winter coverage */}
          <HighlightCard
            icon="☀️"
            title="Summer & Winter Camp Planning"
            items={[
              <><strong>Summer 2027</strong> – Most camp registration opens Jan–Mar 2027. City rec programs fill fast—register opening day.</>,
              <><strong>Winter Break 2026</strong> – Many cities offer Dec 23–Jan 6 break camps. Check Pasadena, Arcadia, La Cañada for openings.</>,
              <><strong>Spring Break 2027</strong> – Limited spots; registration typically 4–6 weeks before break dates.</>,
              <><strong>Year-Round Options</strong> – Martial arts, gymnastics, swim lessons, and arts classes run continuously across all cities.</>,
            ]}
          />

          {/* Regional highlights */}
          <HighlightCard
            icon="🏙️"
            title="Highlights by Area"
            items={[
              <><strong>Pasadena/Altadena</strong> – PRCS camps ($10–$75 for residents), Kidspace, Rose Bowl Aquatics, Armory arts scholarships.</>,
              <><strong>San Gabriel Valley</strong> – Arcadia Wilderness Camp, La Cañada Day Camp, Monterey Park, Rosemead, San Gabriel & Temple City rec programs.</>,
              <><strong>LA City Rec Centers</strong> – 26 locations including El Sereno, Rose Hill (90032), Lincoln Heights, Highland Park. PlayLA $10 sports leagues.</>,
              <><strong>Glendale/Burbank</strong> – City camps, YMCA, plus studio-adjacent specialty camps (animation, film, voice).</>,
              <><strong>LA Westside</strong> – Culver City, Santa Monica, Malibu day camps and surf/beach programs.</>,
              <><strong>Elite & Overnight</strong> – Private-school summer academies, pro sports camps, plus Catalina Island, Idyllwild, Running Springs, Thousand Oaks, Carson, and Agoura Hills programs.</>,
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
