import { useState } from "react";
import { trpc } from "@/lib/trpc";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search, SlidersHorizontal, X, Grid3x3, Map as MapIcon } from "lucide-react";
import { MapView } from "@/components/Map";
import { useRef } from "react";

export default function Properties() {
  const [search, setSearch] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [borough, setBorough] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const mapRef = useRef<google.maps.Map | null>(null);

  const { data: properties, isLoading } = trpc.properties.list.useQuery({
    search,
    neighborhood: neighborhood || undefined,
    borough: borough || undefined,
    minPrice: minPrice ? parseInt(minPrice) : undefined,
    maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
    bedrooms: bedrooms || undefined,
    bathrooms: bathrooms || undefined,
  });

  const neighborhoods = ["Washington Heights", "Inwood", "Harlem", "Upper West Side", "Upper East Side", "Midtown", "Chelsea", "Greenwich Village", "Lower East Side", "Financial District", "Williamsburg", "Brooklyn Heights", "Park Slope", "Astoria", "Long Island City", "Jackson Heights", "Sunnyside"];
  const boroughs = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"];

  const clearFilters = () => {
    setSearch("");
    setNeighborhood("");
    setBorough("");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("");
    setBathrooms("");
  };

  const hasActiveFilters = search || neighborhood || borough || minPrice || maxPrice || bedrooms || bathrooms;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-[400px] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/luxinter3.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Featured Properties
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            Discover exceptional homes across Manhattan, Brooklyn, and Queens
          </p>
        </div>
      </div>

      <div className="container py-8">
        {/* Header - Removed since we now have hero */}

        {/* Search Bar */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by address, neighborhood, or building..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
              <div className="flex gap-1 border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="gap-2"
                >
                  <Grid3x3 className="h-4 w-4" />
                  Grid
                </Button>
                <Button
                  variant={viewMode === 'map' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('map')}
                  className="gap-2"
                >
                  <MapIcon className="h-4 w-4" />
                  Map
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <Select value={borough} onValueChange={setBorough}>
                  <SelectTrigger>
                    <SelectValue placeholder="Borough" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Boroughs</SelectItem>
                    {boroughs.map((b: string) => (
                      <SelectItem key={b} value={b}>{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={neighborhood} onValueChange={setNeighborhood}>
                  <SelectTrigger>
                    <SelectValue placeholder="Neighborhood" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Neighborhoods</SelectItem>
                    {neighborhoods?.map((n: string) => (
                      <SelectItem key={n} value={n}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  type="number"
                  placeholder="Min Price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />

                <Input
                  type="number"
                  placeholder="Max Price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />

                <Select value={bedrooms} onValueChange={setBedrooms}>
                  <SelectTrigger>
                    <SelectValue placeholder="Bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any</SelectItem>
                    <SelectItem value="0">Studio</SelectItem>
                    <SelectItem value="1">1 Bed</SelectItem>
                    <SelectItem value="2">2 Beds</SelectItem>
                    <SelectItem value="3">3 Beds</SelectItem>
                    <SelectItem value="4">4+ Beds</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={bathrooms} onValueChange={setBathrooms}>
                  <SelectTrigger>
                    <SelectValue placeholder="Bathrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any</SelectItem>
                    <SelectItem value="1">1 Bath</SelectItem>
                    <SelectItem value="2">2 Baths</SelectItem>
                    <SelectItem value="3">3+ Baths</SelectItem>
                  </SelectContent>
                </Select>

                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    onClick={clearFilters}
                    className="gap-2"
                  >
                    <X className="h-4 w-4" />
                    Clear All
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4 text-sm text-muted-foreground">
          {isLoading ? "Searching..." : `${properties?.length || 0} properties found`}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : properties && properties.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property: any) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <MapView
              className="h-[calc(100vh-300px)] rounded-lg"
              initialCenter={{ lat: 40.7831, lng: -73.9712 }} // NYC center
              initialZoom={12}
              onMapReady={(map) => {
                mapRef.current = map;
                
                // Add markers for all properties with coordinates
                properties.forEach((property: any) => {
                  if (property.latitude && property.longitude) {
                    // Create house icon for property marker
                    const houseIcon = document.createElement('div');
                    houseIcon.innerHTML = '🏠';
                    houseIcon.style.fontSize = '28px';
                    houseIcon.style.cursor = 'pointer';

                    const marker = new google.maps.marker.AdvancedMarkerElement({
                      map,
                      position: {
                        lat: parseFloat(property.latitude),
                        lng: parseFloat(property.longitude)
                      },
                      content: houseIcon,
                      title: property.address
                    });

                    // Add click listener to show info window
                    marker.addListener('click', () => {
                      const infoContent = [
                        '<div style="padding: 8px; max-width: 200px;">',
                        `<h3 style="font-weight: bold; margin-bottom: 4px;">${property.address}</h3>`,
                        `<p style="color: #b8860b; font-weight: bold; margin-bottom: 4px;">$${property.price?.toLocaleString()}/mo</p>`,
                        '<p style="font-size: 14px; color: #666;">',
                        `${property.bedrooms || '0'} Bed • ${property.bathrooms || '0'} Bath`,
                        '</p>',
                        `<a href="/properties/${property.slug}" style="color: #b8860b; text-decoration: underline; font-size: 14px;">View Details →</a>`,
                        '</div>'
                      ].join('');
                      
                      const infoWindow = new google.maps.InfoWindow({
                        content: infoContent
                      });
                      infoWindow.open(map, marker);
                    });
                  }
                });

                // Fit bounds to show all markers
                if (properties.length > 0) {
                  const bounds = new google.maps.LatLngBounds();
                  properties.forEach((property: any) => {
                    if (property.latitude && property.longitude) {
                      bounds.extend({
                        lat: parseFloat(property.latitude),
                        lng: parseFloat(property.longitude)
                      });
                    }
                  });
                  map.fitBounds(bounds);
                }
              }}
            />
          )
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">
                No properties found matching your criteria.
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
