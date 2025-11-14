import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { useMemo } from "react";

export default function Neighborhoods() {
  const { data: neighborhoods, isLoading } = trpc.neighborhoods.list.useQuery();

  // Group neighborhoods by borough
  const boroughGroups = useMemo(() => {
    if (!neighborhoods) return {};
    
    return neighborhoods.reduce((acc, neighborhood) => {
      const borough = neighborhood.borough || "Other";
      if (!acc[borough]) acc[borough] = [];
      acc[borough].push(neighborhood);
      return acc;
    }, {} as Record<string, typeof neighborhoods>);
  }, [neighborhoods]);

  // Define borough order
  const boroughOrder = ["Manhattan", "Brooklyn", "Queens", "Bronx"];
  const sortedBoroughs = boroughOrder.filter(b => boroughGroups[b]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[60vh] min-h-[500px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: 'url(/neighborhoods-hero.jpg)' }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Neighborhoods
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Explore {neighborhoods?.length || 29} vibrant neighborhoods across Manhattan, Brooklyn, Queens, and the Bronx
          </p>
        </div>
      </section>

      {/* Areas of Expertise Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">
            Areas of Expertise
          </h2>

          {/* Borough Sections */}
          <div className="space-y-20">
            {sortedBoroughs.map((borough) => {
              const boroughNeighborhoods = boroughGroups[borough] || [];
              
              return (
                <div key={borough}>
                  {/* Borough Title */}
                  <div className="mb-8">
                    <h3 className="font-serif text-3xl font-bold text-foreground mb-2">
                      {borough}
                    </h3>
                    <div className="h-1 w-24 bg-primary"></div>
                  </div>

                  {/* Neighborhood Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {boroughNeighborhoods.map((neighborhood) => (
                      <Link key={neighborhood.id} href={`/neighborhoods/${neighborhood.slug}`}>
                        <Card className="group relative overflow-hidden h-[400px] cursor-pointer transition-transform duration-300 hover:scale-[1.02]">
                          {/* Background Image */}
                          <div 
                            className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                            style={{
                              backgroundImage: neighborhood.imageUrl 
                                ? `url(${neighborhood.imageUrl})` 
                                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            }}
                          ></div>

                          {/* Dark Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                          {/* Content */}
                          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                            <h4 className="font-serif text-3xl font-bold mb-2">
                              {neighborhood.name}
                            </h4>
                            <p className="text-sm text-white/90 mb-4">
                              {neighborhood.borough}
                            </p>

                            {/* Stats Row */}
                            <div className="flex items-center gap-4 text-sm mb-4">
                              {neighborhood.medianRent && (
                                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded">
                                  {neighborhood.medianRent}
                                </span>
                              )}
                              {(() => {
                                try {
                                  const features = neighborhood.features ? JSON.parse(neighborhood.features) : {};
                                  if (features.walkScore) {
                                    return (
                                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded">
                                        Walk Score: {features.walkScore}
                                      </span>
                                    );
                                  }
                                } catch (e) {
                                  return null;
                                }
                                return null;
                              })()}
                            </div>

                            {/* Explore Button */}
                            <button className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                              Explore
                              <svg 
                                className="w-5 h-5" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path 
                                  strokeLinecap="round" 
                                  strokeLinejoin="round" 
                                  strokeWidth={2} 
                                  d="M17 8l4 4m0 0l-4 4m4-4H3" 
                                />
                              </svg>
                            </button>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
