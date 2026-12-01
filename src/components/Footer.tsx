export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h3 className="text-white font-semibold text-lg mb-2">
            SoCal Youth Camps & Sports Guide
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
        </div>
      </div>
    </footer>
  );
}
