import { Link } from "wouter";
import { Instagram, Linkedin, Facebook, Youtube } from "lucide-react";

// Minimal Luxury Homepage - Gemini Style
// Only: Hero, 3 Featured Properties, About Milton, Social Links

export default function Home() {
  // Hardcoded 3 specific featured properties as requested
  const featuredProperties = [
    {
      id: 1,
      address: "715 W 180th Street 24",
      city: "New York City, New York",
      neighborhood: "Washington Heights",
      price: 3950,
      bedrooms: 3,
      bathrooms: 1,
      squareFeet: null,
      type: "Apartment for Rent",
      image: "/images/715-w-180th-street-24.jpg",
      slug: "715-w-180th-street-24-new-york-ny-10033"
    },
    {
      id: 2,
      address: "34-20 83rd Street 2D",
      city: "New York, New York",
      neighborhood: "Jackson Heights",
      price: 450000,
      bedrooms: 1,
      bathrooms: 1,
      squareFeet: 850,
      type: "Co-op for Sale",
      image: "/images/34-20-83rd-street-2d.jpg",
      slug: "34-20-83rd-street-2d-jackson-heights-ny-11372"
    },
    {
      id: 3,
      address: "15 Fort Washington Avenue 3A",
      city: "New York City, New York",
      neighborhood: "Washington Heights",
      price: 599999,
      bedrooms: 3,
      bathrooms: 1,
      squareFeet: 1,
      type: "Co-op for Sale",
      image: "/images/15-fort-washington-avenue-3a.jpg",
      slug: "15-fort-washington-avenue-3a-new-york-ny-10032"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Luxury Minimal */}
      <header className="relative h-screen w-full overflow-hidden flex flex-col bg-[#1A1A1A]">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ 
            backgroundImage: "url('/images/nyc-ariel.jpg')",
            backgroundAttachment: 'fixed'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center text-white px-6">
          <span className="text-xs font-bold uppercase tracking-[0.3em] mb-6 text-white/90">
            New York City Real Estate
          </span>
          
          <h1 className="text-7xl md:text-9xl font-serif mb-8 leading-none tracking-tight">
            Milton<br className="md:hidden"/>
            <span className="md:inline"> </span>Coste
          </h1>
          
          <div className="h-[1px] w-24 bg-white mb-8 opacity-50"></div>
          
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] max-w-md leading-relaxed opacity-90">
            Licensed Associate Real Estate Broker
          </p>
        </div>

        <div className="relative z-20 p-8 md:p-12 flex justify-between items-end text-white">
          <div className="hidden md:block text-xs font-bold uppercase tracking-widest opacity-80">
            Manhattan • Brooklyn • Queens
          </div>
          <div className="text-xs font-bold uppercase tracking-widest opacity-80">
            (917) 416-7433
          </div>
        </div>
      </header>

      {/* Featured Properties Section - Gemini Luxury Style */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
              Curated Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Featured Properties</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {featuredProperties.map((property) => (
              <Link key={property.id} href={`/properties/${property.slug}`}>
                <div className="group cursor-pointer">
                  {/* Property Image */}
                  <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden mb-6">
                    <img
                      src={property.image}
                      alt={property.address}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = '/images/placeholder-property.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
                    {/* Property Type Label */}
                    <div className="absolute top-4 left-4 bg-white/95 text-gray-900 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      {property.type}
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium text-gray-800">{property.address}</h3>
                    <p className="text-xs uppercase tracking-wider text-gray-500">{property.neighborhood}</p>
                    
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-2xl font-serif text-[#1A1A1A] mb-3">
                        ${property.price.toLocaleString()}
                        {property.type.includes('Rent') && <span className="text-base">/mo</span>}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs uppercase tracking-wider text-gray-600">
                        {property.bedrooms && (
                          <span>{property.bedrooms} bed</span>
                        )}
                        {property.bathrooms && (
                          <span>{property.bathrooms} bath</span>
                        )}
                        {property.squareFeet && property.squareFeet > 1 && (
                          <span>{property.squareFeet} sq ft</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link href="/properties">
              <button className="border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300">
                View All Listings
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Milton Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Headshot */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[3/4] bg-gray-200 relative z-10 overflow-hidden">
                <img 
                  src="/milton-headshot.jpg" 
                  alt="Milton Coste" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative shadow element */}
              <div className="absolute -bottom-8 -right-8 w-full h-full border border-[#1A1A1A] z-0 hidden md:block"></div>
            </div>
            
            <div className="lg:col-span-1"></div>
            
            {/* Bio */}
            <div className="lg:col-span-6">
              <h2 className="text-5xl md:text-6xl font-serif mb-8 text-[#1A1A1A]">
                About<br/>Milton Coste
              </h2>
              <div className="w-20 h-[2px] bg-[#B40101] mb-8"></div>
              
              <div className="prose prose-lg text-gray-600 leading-relaxed mb-12">
                <p>
                  Milton Coste is a dedicated real estate professional specializing in sales, investments, and rentals across New York City's most sought-after neighborhoods. With deep knowledge of the Manhattan, Brooklyn, and Queens markets, Milton brings expertise and personalized service to every transaction.
                </p>
                <p>
                  Throughout his career, Milton has developed a reputation for integrity, market insight, and unwavering commitment to his clients' success. Whether you're buying your first home, selling a property, or building an investment portfolio, Milton provides the guidance and expertise you need.
                </p>
              </div>
              
              <Link href="/about">
                <button className="inline-block border-b border-black pb-1 text-xs font-bold uppercase tracking-widest hover:text-[#B40101] hover:border-[#B40101] transition-colors mb-12">
                  Read Full Bio
                </button>
              </Link>

              {/* Social Links */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">
                  Connect On Social
                </h3>
                <p className="text-sm text-gray-600 mb-6">Follow my journey through NYC real estate.</p>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://www.instagram.com/miltoncoste/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-300 hover:border-[#B40101] hover:text-[#B40101] transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.tiktok.com/@miltoncoste" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-300 hover:border-[#B40101] hover:text-[#B40101] transition-colors"
                    aria-label="TikTok"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/milton-coste-79690a91/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-300 hover:border-[#B40101] hover:text-[#B40101] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.facebook.com/miltoncoste/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-300 hover:border-[#B40101] hover:text-[#B40101] transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.youtube.com/@miltoncoste" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-300 hover:border-[#B40101] hover:text-[#B40101] transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
