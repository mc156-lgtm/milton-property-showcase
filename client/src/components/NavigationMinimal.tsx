import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, COMPLIANCE_URLS } from "@/const";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

// Minimal Navigation - Only Home, Listings (dropdown with 3 featured), About, Compliance
export default function NavigationMinimal() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listingsOpen, setListingsOpen] = useState(false);
  
  // Fetch featured properties for dropdown
  const { data: properties } = trpc.properties.getFeatured.useQuery();
  const featuredProperties = properties?.slice(0, 3) || [];

  return (
    <>
      {/* Compliance Bar */}
      <div className="bg-gray-100 text-gray-600 text-xs py-2">
        <div className="container flex flex-wrap justify-center gap-4">
          <a href={COMPLIANCE_URLS.fairHousing} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            Fair Housing Notice
          </a>
          <a href={COMPLIANCE_URLS.standardOperatingProcedure} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            Standard Operating Procedure
          </a>
          <Link href={COMPLIANCE_URLS.reasonableAccommodation}>
            <span className="hover:text-gray-900 cursor-pointer">Reasonable Accommodation</span>
          </Link>
          <a href={COMPLIANCE_URLS.fareAct} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            FARE Act
          </a>
          <a href={COMPLIANCE_URLS.consumerAlert} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            Consumer Alert
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <img src={APP_LOGO} alt={APP_TITLE} className="h-10" />
                <span className="font-serif text-xl font-bold text-gray-900">Milton Coste</span>
              </div>
            </Link>

            {/* Desktop Navigation - Minimal */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/">
                <span className="text-sm font-medium hover:text-red-600 cursor-pointer transition-colors uppercase tracking-wider">
                  Home
                </span>
              </Link>

              {/* Listings Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-1 text-sm font-medium hover:text-red-600 cursor-pointer transition-colors uppercase tracking-wider"
                  onClick={() => setListingsOpen(!listingsOpen)}
                >
                  Listings <ChevronDown className="h-4 w-4" />
                </button>
                
                {listingsOpen && featuredProperties.length > 0 && (
                  <div
                    className="absolute top-full left-0 mt-2 w-72 bg-white border border-gray-200 shadow-lg rounded-sm z-50"
                  >
                    {featuredProperties.map((property) => (
                      <Link key={property.id} href={`/properties/${property.slug}`}>
                        <div
                          className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          onClick={() => setListingsOpen(false)}
                        >
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {property.address}
                          </div>
                          <div className="text-xs text-gray-500 mb-1">
                            {property.neighborhood}
                          </div>
                          <div className="text-sm font-semibold text-red-600">
                            ${property.price?.toLocaleString()}
                            {property.listingType === 'Rental' && <span className="text-xs">/mo</span>}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/about">
                <span className="text-sm font-medium hover:text-red-600 cursor-pointer transition-colors uppercase tracking-wider">
                  About
                </span>
              </Link>

              <a href="tel:9174167433" className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">
                (917) 416-7433
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <Link href="/">
                  <span 
                    className="block px-4 py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer uppercase tracking-wider"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </span>
                </Link>

                {/* Mobile Listings Submenu */}
                <div>
                  <div className="px-4 py-2 text-sm font-medium text-gray-900 uppercase tracking-wider">
                    Listings
                  </div>
                  {featuredProperties.map((property) => (
                    <Link key={property.id} href={`/properties/${property.slug}`}>
                      <div
                        className="pl-8 pr-4 py-2 hover:bg-gray-50 cursor-pointer"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="text-sm text-gray-900 mb-1">
                          {property.address}
                        </div>
                        <div className="text-xs text-gray-500 mb-1">
                          {property.neighborhood}
                        </div>
                        <div className="text-sm font-semibold text-red-600">
                          ${property.price?.toLocaleString()}
                          {property.listingType === 'Rental' && <span className="text-xs">/mo</span>}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link href="/about">
                  <span 
                    className="block px-4 py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer uppercase tracking-wider"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </span>
                </Link>

                <a 
                  href="tel:9174167433" 
                  className="block px-4 py-2 text-sm font-medium text-red-600 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  (917) 416-7433
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
