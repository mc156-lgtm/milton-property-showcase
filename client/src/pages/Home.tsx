import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { AGENT_INFO } from "@/const";
import PropertyCard from "@/components/PropertyCard";
import { ArrowRight, Building2, MapPin, Award } from "lucide-react";
import { Link } from "wouter";
import { trackEvent } from "@/lib/analytics";
import { IDXSearchBar } from "@/components/IDXWidgets";

export default function Home() {
  const { data: featuredProperties, isLoading } = trpc.properties.getFeatured.useQuery(6);
  const { data: stats } = trpc.properties.stats.useQuery();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-muted to-background py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
              Find Your Perfect NYC Home
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Expert guidance for Manhattan, Brooklyn, and Queens rentals with {AGENT_INFO.name}, 
              your trusted {AGENT_INFO.company} Licensed Associate Real Estate Broker with 25+ years of experience.
            </p>
            {/* IDX Search Widget */}
            <div className="mb-8 max-w-2xl">
              <IDXSearchBar />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground"
                  onClick={() => trackEvent('properties_click', { source: 'home_hero' })}
                >
                  View All Properties
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => trackEvent('calendly_click', { source: 'home_hero' })}
                >
                  Schedule Consultation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-12 bg-muted">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stats.total}+</div>
                <div className="text-sm text-muted-foreground">Properties Managed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stats.rented}</div>
                <div className="text-sm text-muted-foreground">Successful Rentals</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">25+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">29</div>
                <div className="text-sm text-muted-foreground">NYC Neighborhoods</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Properties
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our handpicked selection of premium NYC rentals
            </p>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : featuredProperties && featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No featured properties available at the moment.
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button size="lg" variant="outline">
                View All Properties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose {AGENT_INFO.name}?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Extensive Portfolio</h3>
              <p className="text-muted-foreground">
                Access to hundreds of exclusive listings across Manhattan, Brooklyn, and Queens
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Local Expertise</h3>
              <p className="text-muted-foreground">
                Deep knowledge of 29 NYC neighborhoods with insider insights and market trends
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Proven Track Record</h3>
              <p className="text-muted-foreground">
                25+ years of experience with hundreds of successful rental transactions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-12 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Let's schedule a consultation to discuss your needs and preferences
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary">
                  Schedule Consultation
                </Button>
              </a>
              <a href={`tel:${AGENT_INFO.phone}`}>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Call {AGENT_INFO.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
