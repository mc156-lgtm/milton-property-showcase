import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Grid3x3, List, Search, ArrowUpDown } from "lucide-react";
import NavigationMinimal from "@/components/NavigationMinimal";
import Footer from "@/components/Footer";

type SortField = 'price' | 'bedrooms' | 'neighborhood' | 'date';
type SortDirection = 'asc' | 'desc';

export default function FeaturedListings() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const { data: settings } = trpc.settings.getFeaturedSettings.useQuery();
  const { data: properties, isLoading } = trpc.properties.getFeatured.useQuery();

  // Filter properties based on settings
  const filteredProperties = useMemo(() => {
    if (!properties || !settings) return [];

    return properties.filter(prop => {
      // Apply search filter
      if (search) {
        const searchLower = search.toLowerCase();
        const matchesSearch = 
          prop.address?.toLowerCase().includes(searchLower) ||
          prop.neighborhood?.toLowerCase().includes(searchLower) ||
          prop.borough?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Apply settings filter
      const isRented = prop.rented === 1;
      const isSale = prop.listingType === 'sale';
      const isRental = prop.listingType === 'rental';

      if (isRented && isSale && !settings.showSold) return false;
      if (isRented && isRental && !settings.showRented) return false;
      if (!isRented && isSale && !settings.showForSale) return false;
      if (!isRented && isRental && !settings.showForRent) return false;

      return true;
    });
  }, [properties, settings, search]);

  // Sort properties
  const sortedProperties = useMemo(() => {
    if (!filteredProperties) return [];

    return [...filteredProperties].sort((a, b) => {
      let aVal, bVal;

      switch (sortField) {
        case 'price':
          aVal = a.price || 0;
          bVal = b.price || 0;
          break;
        case 'bedrooms':
          aVal = parseInt(a.bedrooms || '0');
          bVal = parseInt(b.bedrooms || '0');
          break;
        case 'neighborhood':
          aVal = a.neighborhood || '';
          bVal = b.neighborhood || '';
          break;
        case 'date':
        default:
          aVal = new Date(a.createdAt).getTime();
          bVal = new Date(b.createdAt).getTime();
          break;
      }

      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  }, [filteredProperties, sortField, sortDirection]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getStatusBadge = (prop: any) => {
    const isRented = prop.rented === 1;
    const isSale = prop.listingType === 'sale';

    if (isRented && isSale) return <Badge variant="secondary">SOLD</Badge>;
    if (isRented) return <Badge variant="secondary">RENTED</Badge>;
    if (isSale) return <Badge variant="default">FOR SALE</Badge>;
    return <Badge variant="default">FOR RENT</Badge>;
  };

  const getMainImage = (prop: any) => {
    if (prop.localImage) return prop.localImage;
    if (prop.images) {
      try {
        const images = JSON.parse(prop.images);
        if (images.length > 0) return images[0];
      } catch (e) {}
    }
    return '/images/placeholder-property.jpg';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavigationMinimal />
      
      <main className="flex-1">
        <div className="container py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Featured Listings
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our curated selection of premium properties
            </p>
          </div>

          {/* Controls */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by address or neighborhood..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* View Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          )}

          {/* Grid View */}
          {!isLoading && viewMode === 'grid' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProperties.map((property) => (
                <Link key={property.id} href={`/properties/${property.slug}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={getMainImage(property)}
                        alt={property.address || ''}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-semibold text-2xl">
                          ${property.price?.toLocaleString()}
                        </div>
                        {getStatusBadge(property)}
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {property.bedrooms} BD | {property.bathrooms} BA
                        {property.squareFeet && ` | ${property.squareFeet.toLocaleString()} sqft`}
                      </div>
                      <div className="font-medium mb-1">{property.address}</div>
                      <div className="text-sm text-muted-foreground">
                        {property.neighborhood}
                        {property.borough && `, ${property.borough}`}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* List View */}
          {!isLoading && viewMode === 'list' && (
            <div className="space-y-4">
              {/* Table Header */}
              <Card>
                <CardContent className="p-0">
                  <div className="hidden md:grid md:grid-cols-12 gap-4 p-4 font-semibold text-sm border-b">
                    <div className="col-span-1">Image</div>
                    <div className="col-span-3">
                      <button
                        onClick={() => toggleSort('neighborhood')}
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        Address
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="col-span-2">
                      <button
                        onClick={() => toggleSort('price')}
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        Price
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="col-span-2">
                      <button
                        onClick={() => toggleSort('bedrooms')}
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        Beds/Baths
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="col-span-2">Neighborhood</div>
                    <div className="col-span-2">Status</div>
                  </div>

                  {/* Table Rows */}
                  {sortedProperties.map((property) => (
                    <Link key={property.id} href={`/properties/${property.slug}`}>
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 hover:bg-muted/50 transition-colors cursor-pointer border-b last:border-b-0">
                        <div className="col-span-1">
                          <img
                            src={getMainImage(property)}
                            alt={property.address || ''}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </div>
                        <div className="col-span-3 flex flex-col justify-center">
                          <div className="font-medium">{property.address}</div>
                          <div className="text-sm text-muted-foreground md:hidden">
                            {property.neighborhood}
                          </div>
                        </div>
                        <div className="col-span-2 flex items-center font-semibold">
                          ${property.price?.toLocaleString()}
                        </div>
                        <div className="col-span-2 flex items-center text-sm">
                          {property.bedrooms} BD | {property.bathrooms} BA
                        </div>
                        <div className="col-span-2 hidden md:flex items-center text-sm">
                          {property.neighborhood}
                        </div>
                        <div className="col-span-2 flex items-center">
                          {getStatusBadge(property)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && sortedProperties.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No featured listings found</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
