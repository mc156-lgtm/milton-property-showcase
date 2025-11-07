import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Search, ArrowLeft, Image as ImageIcon, Palette } from "lucide-react";
import { useLocation } from "wouter";

export default function AdminCanvaCreate() {
  const { user, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);
  const [creatingDesign, setCreatingDesign] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createDesignMutation = trpc.canva.createDesignFromProperty.useMutation();

  const { data: properties, isLoading } = trpc.properties.list.useQuery({ 
    availableOnly: false 
  });

  // Check authentication
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    setLocation("/");
    return null;
  }

  // Filter properties based on search
  const filteredProperties = properties?.filter((property) => {
    const query = searchQuery.toLowerCase();
    return (
      property.address.toLowerCase().includes(query) ||
      property.neighborhood?.toLowerCase().includes(query) ||
      property.borough?.toLowerCase().includes(query)
    );
  });

  const handlePropertySelect = async (propertyId: number) => {
    console.log('[AdminCanvaCreate] handlePropertySelect called with propertyId:', propertyId);
    setSelectedProperty(propertyId);
    setCreatingDesign(true);
    setError(null);

    try {
      console.log('[AdminCanvaCreate] Calling createDesignMutation...');
      const result = await createDesignMutation.mutateAsync({ propertyId });
      
      if (result.success && result.designUrl) {
        // Open Canva in a new tab
        window.open(result.designUrl, '_blank');
        
        // Show success message
        alert(
          `Design creation initiated!\n\n` +
          `Property: ${result.property.address}\n` +
          `Price: $${result.property.price.toLocaleString()}/mo\n\n` +
          `Canva has been opened in a new tab. You can now:\n` +
          `1. Choose a template (Instagram post, flyer, Facebook ad, etc.)\n` +
          `2. Manually add property details and images\n` +
          `3. Customize the design\n` +
          `4. Export and download\n\n` +
          `Property images are available in your selection.`
        );
      }
    } catch (err: any) {
      setError(err.message || "Failed to create design");
      alert(`Error: ${err.message || "Failed to create design"}`);
    } finally {
      setCreatingDesign(false);
      setSelectedProperty(null);
    }
  };

  return (
    <div className="container mx-auto py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() => setLocation("/admin/canva")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Canva Integration
        </Button>
        <h1 className="text-3xl font-bold mb-2">Create Marketing Material</h1>
        <p className="text-muted-foreground">
          Select a property to create professional marketing designs
        </p>
      </div>

      {/* Info Alert */}
      <Alert className="mb-6">
        <Palette className="h-4 w-4" />
        <AlertDescription>
          Select any property below to create marketing materials. You can generate Instagram posts, 
          Facebook ads, email headers, and property flyers with auto-populated property data.
        </AlertDescription>
      </Alert>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="text"
            placeholder="Search by address, neighborhood, or borough..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Properties Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : filteredProperties && filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => {
            const images = property.images ? JSON.parse(property.images) : [];
            const mainImage = images[0] || "/placeholder-property.jpg";

            return (
              <Card
                key={property.id}
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => handlePropertySelect(property.id)}
              >
                <div className="relative h-48 bg-muted">
                  {mainImage ? (
                    <img
                      src={mainImage}
                      alt={property.address}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex gap-2">
                    {property.featured === 1 && (
                      <Badge className="bg-primary">Featured</Badge>
                    )}
                    {property.rented === 1 && (
                      <Badge variant="secondary">Rented</Badge>
                    )}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg line-clamp-1">
                    {property.address}
                  </CardTitle>
                  <CardDescription>
                    {property.neighborhood && `${property.neighborhood}, `}
                    {property.borough}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-primary">
                      ${property.price.toLocaleString()}/mo
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {property.bedrooms} bed • {property.bathrooms} bath
                  </div>
                  <Button 
                    className="w-full mt-4" 
                    size="sm"
                    disabled={creatingDesign && selectedProperty === property.id}
                  >
                    {creatingDesign && selectedProperty === property.id ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Palette className="w-4 h-4 mr-2" />
                        Create Design
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              {searchQuery
                ? "No properties found matching your search."
                : "No properties available."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
