import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, COMPLIANCE_URLS } from "@/const";
import { Menu, X } from "lucide-react";
import { useState } from "react";

// Minimal Navigation - Only Home, Listings, About, Compliance
export default function NavigationMinimal() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          <a href={COMPLIANCE_URLS.reasonableAccommodation} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            Reasonable Accommodation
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

              <Link href="/properties">
                <span className="text-sm font-medium hover:text-red-600 cursor-pointer transition-colors uppercase tracking-wider">
                  Listings
                </span>
              </Link>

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

                <Link href="/properties">
                  <span 
                    className="block px-4 py-2 text-sm font-medium hover:bg-gray-100 cursor-pointer uppercase tracking-wider"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Listings
                  </span>
                </Link>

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
