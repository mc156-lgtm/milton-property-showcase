import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MapPin, TrendingUp, ChevronDown, ChevronUp, Building2 } from "lucide-react";
import { useState } from "react";

export default function NeighborhoodsOptionA() {
  const { data: neighborhoods, isLoading } = trpc.neighborhoods.list.useQuery();
  const [expandedBorough, setExpandedBorough] = useState<string | null>("Manhattan");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Group neighborhoods by borough
  const boroughGroups = neighborhoods?.reduce((acc, neighborhood) => {
    const borough = neighborhood.borough || "Other";
    if (!acc[borough]) acc[borough] = [];
    acc[borough].push(neighborhood);
    return acc;
  }, {} as Record<string, typeof neighborhoods>);

  const boroughs = Object.keys(boroughGroups || {}).sort();

  const toggleBorough = (borough: string) => {
    setExpandedBorough(expandedBorough === borough ? null : borough);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-background via-muted to-background py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              NYC Neighborhoods
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore {neighborhoods?.length || 29} vibrant neighborhoods across {boroughs.length} boroughs
            </p>
          </div>
        </div>
      </section>

      {/* Borough Sections */}
      <section className="py-16">
        <div className="container max-w-6xl">
          <div className="space-y-6">
            {boroughs.map((borough) => {
              const isExpanded = expandedBorough === borough;
              const boroughNeighborhoods = boroughGroups?.[borough] || [];
              
              return (
                <div key={borough} className="border rounded-lg overflow-hidden">
                  {/* Borough Header */}
                  <button
                    onClick={() => toggleBorough(borough)}
                    className="w-full px-6 py-4 bg-muted hover:bg-muted/80 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Building2 className="h-6 w-6 text-primary" />
                      <div className="text-left">
                        <h2 className="font-serif text-2xl font-bold">{borough}</h2>
                        <p className="text-sm text-muted-foreground">
                          {boroughNeighborhoods.length} neighborhoods
                        </p>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>

                  {/* Neighborhoods Grid */}
                  {isExpanded && (
                    <div className="p-6 bg-background">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {boroughNeighborhoods.map((neighborhood) => {
                          const features = neighborhood.features ? JSON.parse(neighborhood.features) : {};
                          
                          return (
                            <Link key={neighborhood.id} href={`/neighborhoods/${neighborhood.slug}`}>
                              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                                <CardContent className="p-5">
                                  {/* Header */}
                                  <div className="mb-3">
                                    <div className="flex items-start justify-between mb-1">
                                      <h3 className="font-serif text-xl font-bold">{neighborhood.name}</h3>
                                      <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                                    </div>
                                  </div>

                                  {/* Description */}
                                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                    {neighborhood.description?.split('\n\n')[0]}
                                  </p>

                                  {/* Market Stats */}
                                  <div className="space-y-1.5 mb-3">
                                    {neighborhood.medianRent && (
                                      <div className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">Median Rent</span>
                                        <span className="font-semibold">{neighborhood.medianRent}</span>
                                      </div>
                                    )}
                                    {neighborhood.yoyGrowth && (
                                      <div className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">YoY Growth</span>
                                        <span className={`font-semibold flex items-center ${neighborhood.yoyGrowth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                          <TrendingUp className="h-3 w-3 mr-1" />
                                          {neighborhood.yoyGrowth}
                                        </span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Walk Score */}
                                  {features.walkScore && (
                                    <div className="p-2 bg-muted rounded text-center">
                                      <div className="text-xs text-muted-foreground">Walk Score</div>
                                      <div className="font-bold text-primary">{features.walkScore}/100</div>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
