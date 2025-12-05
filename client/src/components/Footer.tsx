import { AGENT_INFO, COMPLIANCE_URLS } from "@/const";
import { Facebook, Instagram, Linkedin, Youtube, Twitter, MessageCircle } from "lucide-react";
import { TikTok } from "@/components/icons/TikTok";
import { trpc } from "@/lib/trpc";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { data: socialLinks } = trpc.socialMedia.list.useQuery();
  
  const visibleLinks = socialLinks?.filter(link => link.visible === 1) || [];
  
  const platformIcons: Record<string, any> = {
    instagram: Instagram,
    facebook: Facebook,
    linkedin: Linkedin,
    youtube: Youtube,
    twitter: Twitter,
    tiktok: TikTok,
    whatsapp: MessageCircle,
  };

  return (
    <footer className="bg-muted mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">{AGENT_INFO.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {AGENT_INFO.title}<br />
              {AGENT_INFO.company}
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <a href={`tel:${AGENT_INFO.phone}`} className="hover:text-primary">
                  {AGENT_INFO.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${AGENT_INFO.email}`} className="hover:text-primary">
                  {AGENT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/properties" className="hover:text-primary">Properties</a></li>
              <li><a href="/neighborhoods" className="hover:text-primary">Neighborhoods</a></li>
              <li><a href="/about" className="hover:text-primary">About</a></li>
              <li><a href="/blog" className="hover:text-primary">Blog</a></li>
              <li><a href="/contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/fair-housing" className="hover:text-primary">
                  Fair Housing Notice
                </a>
              </li>
              <li>
                <a href={COMPLIANCE_URLS.standardOperatingProcedure} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Standard Operating Procedure
                </a>
              </li>
              <li>
                <a href={COMPLIANCE_URLS.reasonableAccommodation} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Reasonable Accommodation
                </a>
              </li>
              <li>
                <a href={COMPLIANCE_URLS.rentersRights} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  NYC Renter's Rights
                </a>
              </li>
              <li>
                <a href="/fare-act" className="hover:text-primary">
                  FARE Act (Broker Fees)
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4 flex-wrap">
              {visibleLinks.map((link) => {
                const Icon = platformIcons[link.platform];
                return Icon ? (
                  <a 
                    key={link.platform}
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-primary"
                    aria-label={link.platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : null;
              })}
            </div>
            <div className="mt-6">
              <a href="/fair-housing" className="inline-block hover:opacity-80 transition-opacity">
                <img 
                  src="/images/equal-housing-logo.png" 
                  alt="Equal Housing Opportunity" 
                  className="h-16 w-auto"
                  onError={(e) => {
                    // Fallback to data URL if image not found
                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23003366'/%3E%3Cpath d='M50 25 L75 50 L70 50 L70 75 L60 75 L60 55 L40 55 L40 75 L30 75 L30 50 L25 50 Z' fill='white'/%3E%3Ccircle cx='50' cy='50' r='45' fill='none' stroke='white' strokeWidth='2'/%3E%3C/svg%3E";
                  }}
                />
              </a>
              <p className="text-xs text-muted-foreground mt-2">
                Equal Housing Opportunity
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} {AGENT_INFO.name}. All rights reserved.</p>
          <p className="mt-2">Licensed Associate Real Estate Broker | {AGENT_INFO.company}</p>
        </div>
      </div>
    </footer>
  );
}
