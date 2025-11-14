import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { MapPin, TrendingUp, Building2 } from "lucide-react";

export default function NeighborhoodsOptionB() {
  const { data: neighborhoods, isLoading } = trpc.neighborhoods.list.useQuery();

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

      {/* Borough Tabs */}
      <section className="py-16">
        <div className="container">
          <Tabs defaultValue={boroughs[0]} className="w-full">
            <TabsList className="w-full justify-start mb-8 h-auto flex-wrap gap-2">
              {boroughs.map((borough) => {
                const count = boroughGroups?.[borough]?.length || 0;
                return (
                  <TabsTrigger 
                    key={borough} 
                    value={borough}
                    className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <Building2 className="h-4 w-4" />
                    <span className="font-semibold">{borough}</span>
                    <span className="text-xs opacity-70">({count})</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {boroughs.map((borough) => {
              const boroughNeighborhoods = boroughGroups?.[borough] || [];
              
              return (
                <TabsContent key={borough} value={borough} className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {boroughNeighborhoods.map((neighborhood) => {
                      const features = neighborhood.features ? JSON.parse(neighborhood.features) : {};
                      
                      return (
                        <Link key={neighborhood.id} href={`/neighborhoods/${neighborhood.slug}`}>
                          <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                            <CardContent className="p-6">
                              {/* Header */}
                              <div className="mb-4">
                                <div className="flex items-start justify-between mb-2">
                                  <h3 className="font-serif text-2xl font-bold">{neighborhood.name}</h3>
                                  <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                                </div>
                              </div>

                              {/* Description */}
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                                {neighborhood.description?.split('\n\n')[0]}
                              </p>

                              {/* Market Stats */}
                              <div className="space-y-2 mb-4">
                                {neighborhood.medianRent && (
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Median Rent</span>
                                    <span className="font-semibold">{neighborhood.medianRent}</span>
                                  </div>
                                )}
                                {neighborhood.medianSalePrice && (
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Median Sale</span>
                                    <span className="font-semibold">{neighborhood.medianSalePrice}</span>
                                  </div>
                                )}
                                {neighborhood.yoyGrowth && (
                                  <div className="flex items-center justify-between text-sm">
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
                                <div className="p-3 bg-muted rounded-lg">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Walk Score</span>
                                    <span className="font-bold text-primary">{features.walkScore}/100</span>
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
