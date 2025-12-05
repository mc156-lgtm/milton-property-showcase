import { Link } from "wouter";
import { APP_LOGO, APP_TITLE, COMPLIANCE_URLS, AGENT_INFO } from "@/const";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: menuItems } = trpc.menu.list.useQuery();

  // Filter visible menu items and sort by order
  const visibleItems = (menuItems || [])
    .filter(item => item.visible && item.location === "main")
    .sort((a, b) => a.order - b.order);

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
              {visibleItems.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium hover:text-primary cursor-pointer transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.id} href={item.url}>
                    <span className="text-sm font-medium hover:text-primary cursor-pointer transition-colors">
                      {item.label}
                    </span>
                  </Link>
                )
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
              {visibleItems.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.id} href={item.url}>
                    <div
                      className="block py-2 text-sm font-medium hover:text-primary cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </div>
                  </Link>
                )
              ))}

              {/* Mobile Contact Info */}
              <div className="pt-4 border-t space-y-3">
                <a href={`tel:${AGENT_INFO.phone}`} className="flex items-center gap-2 text-sm py-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{AGENT_INFO.phone}</span>
                </a>
                <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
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
