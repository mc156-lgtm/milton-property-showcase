import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { MapPin, TrendingUp, Search } from "lucide-react";
import { useState, useMemo } from "react";

export default function NeighborhoodsOptionC() {
  const { data: neighborhoods, isLoading } = trpc.neighborhoods.list.useQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBorough, setSelectedBorough] = useState<string | null>(null);

  // Get unique boroughs
  const boroughs = useMemo(() => {
    const unique = new Set(neighborhoods?.map(n => n.borough || "Other"));
    return Array.from(unique).sort();
  }, [neighborhoods]);

  // Filter neighborhoods
  const filteredNeighborhoods = useMemo(() => {
    return neighborhoods?.filter(n => {
      const matchesSearch = !searchQuery || 
        n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesBorough = !selectedBorough || n.borough === selectedBorough;
      
      return matchesSearch && matchesBorough;
    });
  }, [neighborhoods, searchQuery, selectedBorough]);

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
            <p className="text-xl text-muted-foreground mb-8">
              Explore {neighborhoods?.length || 29} vibrant neighborhoods across New York City
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search neighborhoods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-16">
        <div className="container">
          {/* Borough Filters */}
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            <Badge
              variant={selectedBorough === null ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm"
              onClick={() => setSelectedBorough(null)}
            >
              All Boroughs ({neighborhoods?.length || 0})
            </Badge>
            {boroughs.map((borough) => {
              const count = neighborhoods?.filter(n => n.borough === borough).length || 0;
              return (
                <Badge
                  key={borough}
                  variant={selectedBorough === borough ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2 text-sm"
                  onClick={() => setSelectedBorough(borough)}
                >
                  {borough} ({count})
                </Badge>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="mb-6 text-center text-muted-foreground">
            Showing {filteredNeighborhoods?.length || 0} neighborhoods
            {searchQuery && ` matching "${searchQuery}"`}
            {selectedBorough && ` in ${selectedBorough}`}
          </div>

          {/* Neighborhoods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNeighborhoods?.map((neighborhood) => {
              const features = neighborhood.features ? JSON.parse(neighborhood.features) : {};
              
              return (
                <Link key={neighborhood.id} href={`/neighborhoods/${neighborhood.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-serif text-2xl font-bold mb-1">{neighborhood.name}</h3>
                            <Badge variant="secondary" className="text-xs">
                              {neighborhood.borough}
                            </Badge>
                          </div>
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

          {/* No Results */}
          {filteredNeighborhoods?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No neighborhoods found matching your criteria</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedBorough(null);
                }}
                className="mt-4 text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
