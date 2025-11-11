import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function AdminAIContent() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const { data: properties } = trpc.properties.list.useQuery({ availableOnly: false });
  
  const generateDescription = trpc.ai.generateDescription.useMutation({
    onSuccess: (data) => {
      const desc = typeof data.description === 'string' ? data.description : '';
      setGeneratedContent(desc);
      setIsGenerating(false);
      toast.success("Description generated!");
    },
    onError: (error) => {
      setIsGenerating(false);
      toast.error("Failed to generate description: " + error.message);
    }
  });

  const updateProperty = trpc.properties.update.useMutation({
    onSuccess: () => {
      toast.success("Property description updated!");
      setGeneratedContent("");
      setSelectedPropertyId(null);
    },
    onError: () => {
      toast.error("Failed to update property");
    }
  });

  // Check authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              {!isAuthenticated ? "Please sign in to access this page." : "You don't have admin permissions."}
            </p>
            {!isAuthenticated ? (
              <a href={getLoginUrl()}>
                <Button size="lg">Sign In</Button>
              </a>
            ) : (
              <Link href="/">
                <Button>Go Home</Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const selectedProperty = properties?.find(p => p.id === selectedPropertyId);

  const handleGenerate = () => {
    if (!selectedProperty) {
      toast.error("Please select a property");
      return;
    }

    setIsGenerating(true);
    generateDescription.mutate({
      address: selectedProperty.address,
      neighborhood: selectedProperty.neighborhood || "",
      bedrooms: selectedProperty.bedrooms || "",
      bathrooms: selectedProperty.bathrooms || "",
      price: selectedProperty.price,
      squareFeet: selectedProperty.squareFeet || undefined,
      amenities: selectedProperty.amenities ? selectedProperty.amenities.split(',').map(a => a.trim()) : [],
      features: selectedProperty.features ? selectedProperty.features.split(',').map(f => f.trim()) : [],
    });
  };

  const handleSave = () => {
    if (!selectedPropertyId || !generatedContent) {
      toast.error("No content to save");
      return;
    }

    updateProperty.mutate({
      id: selectedPropertyId,
      data: { description: generatedContent }
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/admin">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            AI Content Generator
          </h1>
          <p className="text-muted-foreground">
            Generate professional property descriptions using AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Property</CardTitle>
              </CardHeader>
              <CardContent>
                <Select 
                  value={selectedPropertyId?.toString()} 
                  onValueChange={(value) => setSelectedPropertyId(parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a property..." />
                  </SelectTrigger>
                  <SelectContent>
                    {properties?.map((property) => (
                      <SelectItem key={property.id} value={property.id.toString()}>
                        {property.address} - ${property.price.toLocaleString()}/mo
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {selectedProperty && (
              <Card>
                <CardHeader>
                  <CardTitle>Property Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div><strong>Address:</strong> {selectedProperty.address}</div>
                  {selectedProperty.neighborhood && (
                    <div><strong>Neighborhood:</strong> {selectedProperty.neighborhood}</div>
                  )}
                  <div><strong>Price:</strong> ${selectedProperty.price.toLocaleString()}/mo</div>
                  {selectedProperty.bedrooms && (
                    <div><strong>Bedrooms:</strong> {selectedProperty.bedrooms}</div>
                  )}
                  {selectedProperty.bathrooms && (
                    <div><strong>Bathrooms:</strong> {selectedProperty.bathrooms}</div>
                  )}
                  {selectedProperty.squareFeet && (
                    <div><strong>Square Feet:</strong> {selectedProperty.squareFeet}</div>
                  )}
                  {selectedProperty.description && (
                    <div className="pt-4">
                      <strong>Current Description:</strong>
                      <p className="text-muted-foreground mt-2">{selectedProperty.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            <Button 
              onClick={handleGenerate} 
              disabled={!selectedPropertyId || isGenerating}
              className="w-full"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate Description
                </>
              )}
            </Button>
          </div>

          {/* Right Column - Output */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Generated Content</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={generatedContent}
                  onChange={(e) => setGeneratedContent(e.target.value)}
                  placeholder="Generated description will appear here..."
                  className="min-h-[400px] font-sans"
                />
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button 
                onClick={handleSave} 
                disabled={!generatedContent || updateProperty.isPending}
                className="flex-1"
                size="lg"
              >
                {updateProperty.isPending ? "Saving..." : "Save to Property"}
              </Button>
              <Button 
                onClick={() => {
                  setGeneratedContent("");
                  setSelectedPropertyId(null);
                }}
                variant="outline"
                size="lg"
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
