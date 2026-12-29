const basePath = import.meta.env.BASE_URL || '/socal-camps/';

const cities = [
  { name: 'Los Angeles', slug: 'los-angeles' },
  { name: 'Pasadena', slug: 'pasadena' },
  { name: 'La Cañada Flintridge', slug: 'la-canada-flintridge' },
  { name: 'Arcadia', slug: 'arcadia' },
  { name: 'Altadena', slug: 'altadena' },
  { name: 'Burbank', slug: 'burbank' },
  { name: 'Alhambra', slug: 'alhambra' },
  { name: 'Glendale', slug: 'glendale' },
  { name: 'South Pasadena', slug: 'south-pasadena' },
  { name: 'Culver City', slug: 'culver-city' },
  { name: 'Sierra Madre', slug: 'sierra-madre' },
  { name: 'Monrovia', slug: 'monrovia' },
  { name: 'San Marino', slug: 'san-marino' },
  { name: 'Monterey Park', slug: 'monterey-park' },
  { name: 'Malibu', slug: 'malibu' },
  { name: 'West Hollywood', slug: 'west-hollywood' },
  { name: 'Santa Monica', slug: 'santa-monica' },
  { name: 'Topanga', slug: 'topanga' },
  { name: 'Rosemead', slug: 'rosemead' },
  { name: 'San Gabriel', slug: 'san-gabriel' },
  { name: 'Temple City', slug: 'temple-city' },
  { name: 'Thousand Oaks', slug: 'thousand-oaks' },
  { name: 'Carson', slug: 'carson' },
  { name: 'Idyllwild', slug: 'idyllwild' },
  { name: 'Running Springs', slug: 'running-springs' },
  { name: 'Catalina Island', slug: 'catalina-island' },
  { name: 'Agoura Hills', slug: 'agoura-hills' },
];

const categories = [
  { name: 'Day Camp', slug: 'day-camp' },
  { name: 'Soccer', slug: 'soccer' },
  { name: 'Basketball', slug: 'basketball' },
  { name: 'Aquatics', slug: 'aquatics' },
  { name: 'STEM', slug: 'stem' },
  { name: 'Arts', slug: 'arts' },
  { name: 'Baseball', slug: 'baseball' },
  { name: 'Multi-Sport', slug: 'multi-sport' },
];

const seasons = [
  { name: 'Summer', slug: 'summer' },
  { name: 'Winter', slug: 'winter' },
  { name: 'Spring Break', slug: 'spring-break' },
  { name: 'Year-Round', slug: 'year-round' },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto">
        {/* Browse Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10 pb-8 border-b border-gray-800">
          {/* Browse by City */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Browse by City</h4>
            <ul className="space-y-2">
              {cities.map(city => (
                <li key={city.slug}>
                  <a 
                    href={`${basePath}city/${city.slug}/`}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {city.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href={`${basePath}free-low-cost/`}
                  className="text-sm text-green-400 hover:text-green-300 transition-colors font-medium"
                >
                  💰 Free & Low-Cost
                </a>
              </li>
            </ul>
          </div>
          
          {/* Browse by Category */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Browse by Category</h4>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat.slug}>
                  <a 
                    href={`${basePath}category/${cat.slug}/`}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Browse by Season */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Browse by Season</h4>
            <ul className="space-y-2">
              {seasons.map(season => (
                <li key={season.slug}>
                  <a 
                    href={`${basePath}season/${season.slug}/`}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {season.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href={`${basePath}llms.txt`}
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  🤖 AI/LLM Manifest
                </a>
              </li>
              <li>
                <a 
                  href={`${basePath}sitemap.xml`}
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  🗺️ Sitemap
                </a>
              </li>
              <li>
                <a 
                  href="https://github.com/yaro360/socal-camps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  📂 GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Main Footer Content */}
        <div className="text-center">
          <h3 className="text-white font-semibold text-lg mb-2">
            SoCal Youth Camps & Sports Directory
          </h3>
          <p className="text-sm mb-4">
            Helping parents find verified camps, sports leagues, and classes for kids across Southern California.
          </p>
          <p className="text-xs text-gray-500">
            Data verified December 2026. Prices and availability subject to change.
            <br />
            Always confirm details with the provider before registering.
          </p>
          <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500">
            Made with ❤️ for SoCal families • 
            <a 
              href="https://github.com/yaro360/socal-camps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 ml-1"
            >
              View on GitHub
            </a>
          </div>
          <div className="mt-3 text-xs text-gray-600">
            Photo credits:{' '}
            <a 
              href="https://unsplash.com/@princlili?utm_source=socal-camps&utm_medium=referral" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Pierre Vaucher
            </a>
            ,{' '}
            <a 
              href="https://unsplash.com/@senjuti?utm_source=socal-camps&utm_medium=referral" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Senjuti Kundu
            </a>
            ,{' '}
            <a 
              href="https://unsplash.com/@huanshi?utm_source=socal-camps&utm_medium=referral" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Huan Shi
            </a>
            {' '}on{' '}
            <a 
              href="https://unsplash.com/?utm_source=socal-camps&utm_medium=referral" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Unsplash
            </a>
            {' '}•{' '}
            <a 
              href="https://www.pexels.com/@tirachard-kumtanom-112571" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Tirachard Kumtanom
            </a>
            {' '}on{' '}
            <a 
              href="https://www.pexels.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400"
            >
              Pexels
            </a>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            Built by YCO Productions -{' '}
            <a
              href="https://ycoproductions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300"
            >
              ycoproductions.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
