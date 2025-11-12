import { useEffect, useState } from 'react';
import { Home } from 'lucide-react';

export function IDXSearchBar() {
  useEffect(() => {
    // Load IDX Addons script dynamically
    const script = document.createElement('script');
    script.id = 'idxaddons-autocomplete-script';
    script.src = 'https://idxaddons.com/addon/searchtool/S2tAZ0xWY19IeFQ%3DQDnvknqI7JG/';
    script.setAttribute('data-dropdown', 'n');
    
    // Find the container and append script to it
    const container = document.getElementById('idxaddons-autocomplete');
    if (container && !document.getElementById('idxaddons-autocomplete-script')) {
      container.appendChild(script);
    }
    
    return () => {
      // Cleanup script on unmount
      const existingScript = document.getElementById('idxaddons-autocomplete-script');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="idx-search-container relative">
      {/* IDX Addons autocomplete search will render here */}
      <div id="idxaddons-autocomplete"></div>
    </div>
  );
}

export function IDXFeaturedListings() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait for IDX script to load and initialize
    const checkWidget = setInterval(() => {
      const widget = document.querySelector('#idxwidgets-89356');
      if (widget && widget.children.length > 0) {
        setIsLoading(false);
        clearInterval(checkWidget);
      }
    }, 500);

    // Stop checking after 10 seconds
    const timeout = setTimeout(() => {
      clearInterval(checkWidget);
      setIsLoading(false);
    }, 10000);

    return () => {
      clearInterval(checkWidget);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="idx-featured-container relative">
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
          <Home className="h-12 w-12 animate-pulse mb-4" />
          <p className="text-lg font-semibold">Loading featured listings...</p>
          <p className="text-sm">Powered by IDX Broker</p>
        </div>
      )}
      {/* IDX Broker featured listings slideshow will render here */}
      <div id="idxwidgets-89356" className={isLoading ? 'opacity-0 absolute' : 'opacity-100 transition-opacity'}></div>
      
      {/* Fallback if widget doesn't load */}
      {!isLoading && (
        <div className="text-center py-4 text-sm text-gray-500">
          Widget not loading? <a href="https://search.miltoncoste.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Browse all listings</a>
        </div>
      )}
    </div>
  );
}
