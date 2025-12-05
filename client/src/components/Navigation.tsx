import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, COMPLIANCE_URLS, AGENT_INFO } from "@/const";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Compliance Bar */}
      <div className="bg-muted text-muted-foreground text-xs py-2">
        <div className="container flex flex-wrap justify-center gap-4">
          <a href={COMPLIANCE_URLS.fairHousing} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            Fair Housing Notice
          </a>
          <a href={COMPLIANCE_URLS.standardOperatingProcedure} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            Standard Operating Procedure
          </a>
          <a href={COMPLIANCE_URLS.reasonableAccommodation} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            Reasonable Accommodation
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-background border-b sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <img src={APP_LOGO} alt={APP_TITLE} className="h-10" />
                <span className="font-serif text-xl font-bold text-foreground">{AGENT_INFO.name}</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <Link href="/">
                <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  Home
                </span>
              </Link>

              {/* Properties Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  Properties <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/properties">
                      <span className="cursor-pointer w-full">Featured Properties</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/closed-deals">
                      <span className="cursor-pointer w-full">Closed Deals</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/neighborhoods">
                      <span className="cursor-pointer w-full">Neighborhoods</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  Services <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/buy">
                      <span className="cursor-pointer w-full">Buy</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/sell">
                      <span className="cursor-pointer w-full">Sell</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/rent">
                      <span className="cursor-pointer w-full">Rent</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Resources Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  Resources <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/coop-vs-condo">
                      <span className="cursor-pointer w-full">Co-op vs Condo</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/closing-costs">
                      <span className="cursor-pointer w-full">Closing Costs Calculator</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/market-data">
                      <span className="cursor-pointer w-full">Market Data</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/rental-requirements">
                      <span className="cursor-pointer w-full">Rental Requirements</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/transit-guide">
                      <span className="cursor-pointer w-full">Transit Guide</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/mortgage-lenders">
                      <span className="cursor-pointer w-full">Mortgage Lenders</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/fare-act">
                      <span className="cursor-pointer w-full">FARE Act</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/blog">
                      <span className="cursor-pointer w-full">Blog</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/about">
                <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  About
                </span>
              </Link>

              <Link href="/contact">
                <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                  Contact
                </span>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="hidden lg:flex items-center gap-4">
              <a href={`tel:${AGENT_INFO.phone}`} className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>{AGENT_INFO.phone}</span>
              </a>
              <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-primary text-primary-foreground">
                  Schedule Showing
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-background">
            <div className="container py-4 space-y-3">
              <Link href="/">
                <div
                  className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </div>
              </Link>

              {/* Properties Section */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-muted-foreground px-2">Properties</div>
                <Link href="/properties">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Featured Properties
                  </div>
                </Link>
                <Link href="/closed-deals">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Closed Deals
                  </div>
                </Link>
                <Link href="/neighborhoods">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Neighborhoods
                  </div>
                </Link>
              </div>

              {/* Services Section */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-muted-foreground px-2">Services</div>
                <Link href="/buy">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Buy
                  </div>
                </Link>
                <Link href="/sell">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sell
                  </div>
                </Link>
                <Link href="/rent">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Rent
                  </div>
                </Link>
              </div>

              {/* Resources Section */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-muted-foreground px-2">Resources</div>
                <Link href="/coop-vs-condo">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Co-op vs Condo
                  </div>
                </Link>
                <Link href="/closing-costs">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Closing Costs Calculator
                  </div>
                </Link>
                <Link href="/market-data">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Market Data
                  </div>
                </Link>
                <Link href="/rental-requirements">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Rental Requirements
                  </div>
                </Link>
                <Link href="/transit-guide">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Transit Guide
                  </div>
                </Link>
                <Link href="/mortgage-lenders">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Mortgage Lenders
                  </div>
                </Link>
                <Link href="/fare-act">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    FARE Act
                  </div>
                </Link>
                <Link href="/blog">
                  <div
                    className="block py-2 pl-4 text-sm hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Blog
                  </div>
                </Link>
              </div>

              <Link href="/about">
                <div
                  className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </div>
              </Link>

              <Link href="/contact">
                <div
                  className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </div>
              </Link>

              <div className="pt-4 border-t space-y-2">
                <a href={`tel:${AGENT_INFO.phone}`} className="flex items-center gap-2 text-sm py-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{AGENT_INFO.phone}</span>
                </a>
                <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button size="sm" className="w-full bg-primary text-primary-foreground">
                    Schedule Showing
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
