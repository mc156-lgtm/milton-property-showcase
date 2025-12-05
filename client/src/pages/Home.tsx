import { useEffect, useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bed, Bath, Ruler, MapPin, Phone, Mail } from "lucide-react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { data: properties, isLoading } = trpc.properties.getFeatured.useQuery();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Parallax Hero Section - Luxury Style */}
      <header className="relative h-screen w-full overflow-hidden flex flex-col bg-[#1A1A1A]">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ 
            backgroundImage: "url('/images/nyc-ariel.jpg')",
            backgroundAttachment: 'fixed',
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

        <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center text-white px-6">
          {/* Agent Headshot */}
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl mx-auto">
              <img 
                src="/milton-headshot.jpg" 
                alt="Milton Coste" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <span className="text-xs font-bold uppercase tracking-[0.3em] mb-6 animate-fade-in text-white/90">
            New York City Real Estate
          </span>
          
          <h1 className="text-6xl md:text-9xl font-serif mb-8 leading-none tracking-tight animate-fade-in-up">
            Milton<br className="md:hidden"/>
            <span className="md:inline"> </span>Coste
          </h1>
          
          <div className="h-[1px] w-24 bg-white mb-8 opacity-50"></div>
          
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] max-w-md leading-relaxed opacity-90 mb-12">
            Licensed Associate Real Estate Broker
          </p>

          {/* Logos */}
          <div className="flex items-center justify-center gap-6 md:gap-8 mb-12 flex-wrap">
            <img src="/kw-logo.jpg" alt="Keller Williams" className="h-10 md:h-12 opacity-90 hover:opacity-100 transition-opacity" />
            <img src="/equal-housing-logo.png" alt="Equal Housing" className="h-10 md:h-12 opacity-90 hover:opacity-100 transition-opacity" />
            <img src="/realtor-logo.png" alt="Realtor" className="h-10 md:h-12 opacity-90 hover:opacity-100 transition-opacity" />
            <img src="/rebny-logo.png" alt="REBNY" className="h-10 md:h-12 opacity-90 hover:opacity-100 transition-opacity" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm font-bold uppercase tracking-widest"
              >
                View Properties
              </Button>
            </Link>
            <Link href="/about">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 text-sm font-bold uppercase tracking-widest"
              >
                About Milton
              </Button>
            </Link>
          </div>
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

      {/* Stats Section */}
      <section className="py-24 md:py-32 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 text-center">
          <div className="space-y-4">
            <span className="block text-5xl md:text-6xl font-serif text-[#1A1A1A]">{properties?.length || 837}</span>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Active Listings</span>
          </div>
          <div className="space-y-4 border-x-0 md:border-x border-gray-300">
            <span className="block text-5xl md:text-6xl font-serif text-[#1A1A1A]">10+</span>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Years Experience</span>
          </div>
          <div className="space-y-4">
            <span className="block text-5xl md:text-6xl font-serif text-[#1A1A1A]">#1</span>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 block">Client Service</span>
          </div>
        </div>
      </section>

      {/* Featured Properties Section - Luxury Style */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
              Curated Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Featured Properties</h2>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-sm uppercase tracking-wider">Loading...</p>
            </div>
          ) : properties && properties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {properties.slice(0, 3).map((property) => (
                  <Link key={property.id} href={`/properties/${property.slug}`}>
                    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer border-0">
                      <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
                        {property.images && property.images.length > 0 ? (
                          <img
                            src={property.images[0]}
                            alt={property.address}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                            No image
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
                      </div>
                      <div className="p-6 bg-white">
                        <div className="mb-4">
                          <p className="text-2xl font-serif text-[#1A1A1A] mb-3">
                            ${property.price?.toLocaleString()}
                            {property.listingType === 'Rental' && <span className="text-base">/mo</span>}
                          </p>
                          <p className="text-gray-800 font-medium mb-2 text-sm">{property.address}</p>
                          <p className="text-gray-500 text-xs uppercase tracking-wider flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {property.neighborhood}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600 text-xs uppercase tracking-wider pt-4 border-t border-gray-200">
                          {property.bedrooms && (
                            <div className="flex items-center gap-1">
                              <Bed className="w-4 h-4" />
                              <span>{property.bedrooms}</span>
                            </div>
                          )}
                          {property.bathrooms && (
                            <div className="flex items-center gap-1">
                              <Bath className="w-4 h-4" />
                              <span>{property.bathrooms}</span>
                            </div>
                          )}
                          {property.squareFeet && (
                            <div className="flex items-center gap-1">
                              <Ruler className="w-4 h-4" />
                              <span>{property.squareFeet.toLocaleString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>

              <div className="text-center">
                <Link href="/properties">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white px-8 py-6 text-sm font-bold uppercase tracking-widest transition-all duration-300"
                  >
                    View All Properties
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-sm">No properties available at this time.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA Section - Luxury Style */}
      <section className="py-24 md:py-32 bg-[#1A1A1A] text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-white/60 mb-6 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8">Let's Work Together</h2>
          <div className="w-20 h-[2px] bg-white/30 mx-auto mb-12"></div>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you're buying, selling, or investing, I'm here to guide you through every step of your real estate journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:9174167433">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-white/90 px-8 py-6 text-sm font-bold uppercase tracking-widest"
              >
                <Phone className="w-4 h-4 mr-2" />
                (917) 416-7433
              </Button>
            </a>
            <a href="mailto:milton@kwnyc.com">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 text-sm font-bold uppercase tracking-widest"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Milton
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
