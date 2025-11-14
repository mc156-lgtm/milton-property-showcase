import { useState } from "react";
import { trpc } from "@/lib/trpc";
import PropertyCard from "@/components/PropertyCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Search } from "lucide-react";

export default function ClosedDeals() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"price-desc" | "price-asc" | "newest">("price-desc");

  // Query for closed deals (rented or sold properties)
  const { data: properties, isLoading } = trpc.properties.list.useQuery({});

  // Filter properties by search term
  const filteredProperties = properties?.filter((property) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      property.address.toLowerCase().includes(searchLower) ||
      property.neighborhood?.toLowerCase().includes(searchLower) ||
      property.borough?.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section
          className="relative h-[400px] flex items-center justify-center"
          style={{
            backgroundImage: 'url(/images/luxuryaiinterior.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
              Closed Deals
            </h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto">
              Explore our portfolio of successfully completed transactions across NYC
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="border-b bg-muted/30 py-6">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by address or neighborhood..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="newest">Most Recent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Count */}
            {filteredProperties && (
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"}
              </div>
            )}
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-12">
          <div className="container">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredProperties && filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  {searchTerm ? "No properties found matching your search." : "No closed deals available."}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
