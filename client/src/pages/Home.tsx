import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Building2, Home as HomeIcon, Search, TrendingUp, MapPin, Phone, Mail, ChevronRight, Bed, Bath, Maximize } from "lucide-react";
import { APP_TITLE } from "@/const";
import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  
  // Fetch featured properties
  const { data: featuredProperties, isLoading: loadingProperties } = trpc.properties.getFeatured.useQuery();

  // Scroll animations for each section
  const meetSection = useScrollAnimation({ threshold: 0.2 });
  const buyingSelling = useScrollAnimation({ threshold: 0.2 });
  const services = useScrollAnimation({ threshold: 0.2 });
  const neighborhoods = useScrollAnimation({ threshold: 0.1 });
  const testimonials = useScrollAnimation({ threshold: 0.2 });
  const cta = useScrollAnimation({ threshold: 0.3 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Kobi-style neighborhoods with actual database images
  const featuredNeighborhoods = [
    { name: "Tribeca", slug: "tribeca", image: "/images/tribeca.jpg" },
    { name: "SoHo", slug: "soho", image: "/images/soho.jpg" },
    { name: "Chelsea", slug: "chelsea", image: "/images/chelsea.jpg" },
    { name: "Upper East Side", slug: "upper-east-side", image: "/images/lenox-hill-buiilding-.jpg" },
    { name: "Williamsburg", slug: "williamsburg", image: "/images/williamsburg.jpg" },
    { name: "DUMBO", slug: "dumbo", image: "/images/dumbo.jpg" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{
        backgroundColor: scrollY > 50 ? "rgba(255, 255, 255, 0.98)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(10px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(0,0,0,0.1)" : "none"
      }}>
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <img src="/kw-logo.jpg" alt={APP_TITLE} className="h-12 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-sm font-medium hover:text-red-600 transition-colors">ABOUT</Link>
            <Link href="/properties" className="text-sm font-medium hover:text-red-600 transition-colors">PROPERTIES</Link>
            <Link href="/neighborhoods" className="text-sm font-medium hover:text-red-600 transition-colors">NEIGHBORHOODS</Link>
            <Link href="/contact" className="text-sm font-medium hover:text-red-600 transition-colors">CONTACT</Link>
            <a href="tel:+19174167433" className="text-sm font-medium text-red-600">(917) 416-7433</a>
          </nav>
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/nyc-ariel.jpg')",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 animate-fade-in">Milton Coste</h1>
          <p className="text-2xl md:text-3xl font-light mb-12 tracking-wide animate-fade-in-delay">BUY | SELL | INVEST</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/contact">
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300">
                Property Valuation
              </Button>
            </Link>
            <Link href="/properties">
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300">
                Featured Properties
              </Button>
            </Link>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search by Address, City, or Neighborhood"
                className="flex-1 px-6 py-4 rounded-l-md text-black focus:outline-none"
              />
              <Button size="lg" className="bg-black hover:bg-gray-800 rounded-r-md px-8">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center text-white text-xs">
          <p className="opacity-75">We are committed to upholding the principles of all applicable fair housing laws</p>
        </div>
      </section>

      {/* Meet Milton Section */}
      <section 
        ref={meetSection.elementRef as any}
        className={`py-24 bg-gray-50 transition-all duration-700 ${
          meetSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <img 
                src="/milton-headshot.jpg" 
                alt="Milton Coste" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Meet Milton Coste</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Milton Coste is a dedicated real estate professional specializing in sales, investments, and rentals across New York City's most sought-after neighborhoods. With deep knowledge of the Manhattan, Brooklyn, and Queens markets, Milton brings expertise and personalized service to every transaction.
                </p>
                <p>
                  Throughout his career, Milton has developed a reputation for integrity, market insight, and unwavering commitment to his clients' success. Whether you're buying your first home, selling a property, or building an investment portfolio, Milton provides the guidance and expertise you need.
                </p>
                <p>
                  Contact Milton Coste to sell your property or find luxury real estate and homes for sale in Manhattan, Brooklyn, Queens, and beyond.
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                <Link href="/about">
                  <Button variant="default" size="lg" className="bg-black hover:bg-gray-800">
                    LEARN MORE
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="border-black hover:bg-black hover:text-white">
                    CONTACT US
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Explore our handpicked selection of exceptional properties</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {loadingProperties ? (
              <p className="col-span-3 text-center text-gray-500">Loading featured properties...</p>
            ) : featuredProperties && featuredProperties.length > 0 ? (
              featuredProperties.slice(0, 3).map((property) => (
                <Link key={property.id} href={`/properties/${property.slug}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                    <div className="relative h-64">
                      <img
                        src={property.images?.[0] || '/placeholder-property.jpg'}
                        alt={property.address}
                        className="w-full h-full object-cover"
                      />
                      {/* Property Type Label */}
                      <div className="absolute top-4 left-4 bg-white/95 text-gray-900 px-3 py-1 rounded text-sm font-semibold shadow-md">
                        {property.propertyType === 'apartment' && property.listingType === 'rental' && 'Apartment for Rent'}
                        {property.propertyType === 'condo' && property.listingType === 'sale' && 'Condo for Sale'}
                        {property.propertyType === 'co-op' && property.listingType === 'sale' && 'Co-op for Sale'}
                        {!property.propertyType && property.listingType === 'rental' && 'For Rent'}
                        {!property.propertyType && property.listingType === 'sale' && 'For Sale'}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{property.address}</h3>
                      <p className="text-gray-600 mb-4">{property.neighborhood}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold text-red-600">
                          ${property.price?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-gray-600">
                        {property.bedrooms && (
                          <div className="flex items-center gap-1">
                            <Bed className="h-4 w-4" />
                            <span>{property.bedrooms}</span>
                          </div>
                        )}
                        {property.bathrooms && (
                          <div className="flex items-center gap-1">
                            <Bath className="h-4 w-4" />
                            <span>{property.bathrooms}</span>
                          </div>
                        )}
                        {property.squareFeet && (
                          <div className="flex items-center gap-1">
                            <Maximize className="h-4 w-4" />
                            <span>{property.squareFeet} sq ft</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500">No featured properties available at this time.</p>
            )}
          </div>

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button variant="outline" size="lg" className="border-2 border-black hover:bg-black hover:text-white transition-all duration-300">
                VIEW ALL PROPERTIES
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Buying/Selling Split Section with Parallax */}
      <section 
        ref={buyingSelling.elementRef as any}
        className={`grid md:grid-cols-2 transition-all duration-700 ${
          buyingSelling.isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Buying Section */}
        <div className="relative h-96 md:h-[600px] overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{
              backgroundImage: 'url("/images/nyc-real-estate-.jpg")'
            }}
          >
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-300"></div>
          </div>
          <div className="relative h-full flex flex-col items-center justify-center text-white p-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Buying A Property</h2>
            <p className="text-xl mb-8">Browse active listings in the area.</p>
            <Link href="/properties">
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300">
                SEARCH AVAILABLE PROPERTIES
              </Button>
            </Link>
          </div>
        </div>

        {/* Selling Section */}
        <div className="relative h-96 md:h-[600px] overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{
              backgroundImage: 'url("/images/manhattan.jpg")'
            }}
          >
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-300"></div>
          </div>
          <div className="relative h-full flex flex-col items-center justify-center text-white p-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Selling A Property</h2>
            <p className="text-xl mb-8">Find out what your property is really worth.</p>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300">
                GET PROPERTY VALUE
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section - Redesigned */}
      <section 
        ref={services.elementRef as any}
        className={`py-24 bg-gradient-to-br from-gray-50 to-gray-100 transition-all duration-700 ${
          services.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Comprehensive real estate solutions tailored to your needs</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Residential Sales */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-bl-full"></div>
              <div className="relative p-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-600 rounded-lg">
                    <Building2 className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Residential Sales</h3>
                    <p className="text-sm text-red-600 font-medium">BUY & SELL</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  When buying or selling your home, you need an expert who understands the market and can guide you through every step of the process. Milton provides personalized service and market expertise to help you achieve your real estate goals.
                </p>
                <Link href="/buy" className="inline-flex items-center text-red-600 font-medium hover:gap-2 transition-all duration-300">
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>

            {/* Residential Rentals */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-bl-full"></div>
              <div className="relative p-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-600 rounded-lg">
                    <HomeIcon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif mb-2">Residential Rentals</h3>
                    <p className="text-sm text-red-600 font-medium">RENT</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Finding the right rental property requires local knowledge and dedication. Milton works with both landlords and tenants to ensure successful rental transactions, providing comprehensive support throughout the leasing process.
                </p>
                <Link href="/rent" className="inline-flex items-center text-red-600 font-medium hover:gap-2 transition-all duration-300">
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Homes by Area - Kobi Style */}
      <section 
        ref={neighborhoods.elementRef as any}
        className={`py-24 bg-gray-50 transition-all duration-700 ${
          neighborhoods.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif mb-2">Browse Neighborhoods</h2>
          </div>

          {/* 3-Column Grid - Kobi Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {featuredNeighborhoods.map((neighborhood, index) => (
              <Link
                key={neighborhood.slug}
                href={`/neighborhoods/${neighborhood.slug}`}
                className={`group relative block overflow-hidden rounded-lg aspect-[4/3] transition-all duration-700 ${
                  neighborhoods.isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${neighborhood.image}')`,
                  }}
                />

                {/* Strong Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* Text Content - Bottom Left */}
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="text-2xl md:text-3xl font-serif leading-tight">
                    {neighborhood.name}
                    <br />
                    Homes for Sale
                  </h3>
                </div>

                {/* Hover Brightness Effect */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link href="/neighborhoods">
              <Button variant="outline" size="lg" className="border-2 border-black hover:bg-black hover:text-white transition-all duration-300">
                VIEW ALL NEIGHBORHOODS
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        ref={testimonials.elementRef as any}
        className={`py-24 bg-white transition-all duration-700 ${
          testimonials.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">Testimonials</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 bg-gray-50">
              <blockquote className="text-xl text-gray-700 leading-relaxed italic mb-6">
                "Milton and his team made the process of selling our home in New York as smooth as possible. We relied on them extensively and they were on top of every detail. We received great coverage for our listing and the home sold very quickly. We would not hesitate to recommend Milton if you are looking for someone to represent you in the sale of your home."
              </blockquote>
              <p className="text-right font-semibold">— Client Testimonial</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Work With Milton CTA with Parallax Background */}
      <section 
        ref={cta.elementRef as any}
        className={`relative py-24 text-white overflow-hidden transition-all duration-700 ${
          cta.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Parallax Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/gw-bridge.jpg')",
            transform: `translateY(${(scrollY - 2000) * 0.3}px)`,
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Work With Milton</h2>
          <p className="text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            For Milton, his client's needs are always at the top of his list, and he will develop his abilities and skills in any way necessary to meet your needs. You can put your trust in Milton to use all of his expertise, education, and highly developed skills to help you close the deal of your dreams!
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300">
              CONTACT MILTON
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-semibold mb-4">Manhattan</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/neighborhoods/tribeca" className="hover:text-white transition-colors">Tribeca</Link></li>
                <li><Link href="/neighborhoods/soho" className="hover:text-white transition-colors">SoHo</Link></li>
                <li><Link href="/neighborhoods/chelsea" className="hover:text-white transition-colors">Chelsea</Link></li>
                <li><Link href="/neighborhoods/upper-east-side" className="hover:text-white transition-colors">Upper East Side</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Brooklyn</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/neighborhoods/williamsburg" className="hover:text-white transition-colors">Williamsburg</Link></li>
                <li><Link href="/neighborhoods/dumbo" className="hover:text-white transition-colors">DUMBO</Link></li>
                <li><Link href="/neighborhoods/park-slope" className="hover:text-white transition-colors">Park Slope</Link></li>
                <li><Link href="/neighborhoods/brooklyn-heights" className="hover:text-white transition-colors">Brooklyn Heights</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Queens</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/neighborhoods/astoria" className="hover:text-white transition-colors">Astoria</Link></li>
                <li><Link href="/neighborhoods/long-island-city-lic" className="hover:text-white transition-colors">Long Island City</Link></li>
                <li><Link href="/neighborhoods/forest-hills" className="hover:text-white transition-colors">Forest Hills</Link></li>
                <li><Link href="/neighborhoods/flushing" className="hover:text-white transition-colors">Flushing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <a href="tel:+19178581915" className="hover:text-white transition-colors">(917) 858-1915</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:milton@example.com" className="hover:text-white transition-colors">Contact Milton</a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>New York City</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} {APP_TITLE}. All rights reserved.</p>
          </div>
        </div>
      </footer>


    </div>
  );
}
