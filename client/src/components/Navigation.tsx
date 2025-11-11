import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, COMPLIANCE_URLS, AGENT_INFO } from "@/const";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/buy", label: "Buy" },
    { href: "/coop-vs-condo", label: "Co-op vs Condo" },
    { href: "/closing-costs", label: "Closing Costs" },
    { href: "/market-data", label: "Market Data" },
    { href: "/sell", label: "Sell" },
    { href: "/rent", label: "Rent" },
    { href: "/rental-requirements", label: "Rental Guide" },
    { href: "/transit-guide", label: "Transit Guide" },
    { href: "/mortgage-lenders", label: "Mortgage Lenders" },
    { href: "/properties", label: "Properties" },
    { href: "/neighborhoods", label: "Neighborhoods" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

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
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                    {link.label}
                  </span>
                </Link>
              ))}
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
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="container py-4 space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </div>
                </Link>
              ))}
              <div className="pt-4 border-t space-y-2">
                <a href={`tel:${AGENT_INFO.phone}`} className="flex items-center gap-2 text-sm py-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{AGENT_INFO.phone}</span>
                </a>
                <a href={`mailto:${AGENT_INFO.email}`} className="flex items-center gap-2 text-sm py-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>{AGENT_INFO.email}</span>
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
