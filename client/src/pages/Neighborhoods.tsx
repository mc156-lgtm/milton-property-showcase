import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MapPin, TrendingUp, Home, ArrowRight } from "lucide-react";

export default function Neighborhoods() {
  const { data: neighborhoods, isLoading } = trpc.neighborhoods.list.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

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
              Explore {neighborhoods?.length || 29} vibrant neighborhoods across Manhattan, Brooklyn, Queens, and the Bronx
            </p>
          </div>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {neighborhoods?.map((neighborhood) => {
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
                        <p className="text-sm text-muted-foreground">{neighborhood.borough}</p>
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

                      {/* Features */}
                      {features.walkScore && (
                        <div className="mb-4 p-3 bg-muted rounded-lg">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Walk Score</span>
                            <span className="font-bold text-primary">{features.walkScore}/100</span>
                          </div>
                        </div>
                      )}

                      {/* CTA */}
                      <Button variant="ghost" className="w-full group">
                        Explore Neighborhood
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
