import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation, useParams } from "wouter";
import { ArrowLeft, Save, Upload, X, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

export default function AdminPropertyEdit() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const params = useParams();
  const propertyId = params.id ? parseInt(params.id) : null;

  const { data: property, isLoading } = trpc.properties.getById.useQuery(propertyId!, {
    enabled: !!propertyId,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    staleTime: Infinity,
  });

  const updateProperty = trpc.properties.update.useMutation({
    onSuccess: () => {
      toast.success("Property updated successfully");
      setLocation("/admin/properties");
    },
    onError: () => {
      toast.error("Failed to update property");
    },
  });

  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  const [formData, setFormData] = useState({
    address: "",
    buildingAddress: "",
    unit: "",
    neighborhood: "",
    borough: "",
    zipcode: "",
    price: 0,
    bedrooms: "",
    bathrooms: "",
    squareFeet: 0,
    propertyType: "",
    listingType: "",
    status: "",
    description: "",
    amenities: "",
    features: "",
    videoUrl: "",
    matterportUrl: "",
    yearBuilt: 0,
    roomCount: "",
    daysOnMarket: 0,
    maintenance: 0,
    maintenanceFee: 0,
    commonCharges: 0,
    taxAnnualAmount: 0,
  });

  useEffect(() => {
    if (property) {
      // Load existing images
      try {
        const images = property.localImages ? JSON.parse(property.localImages) : [];
        setUploadedImages(Array.isArray(images) ? images : []);
      } catch {
        setUploadedImages([]);
      }
      setFormData({
        address: property.address || "",
        buildingAddress: property.buildingAddress || "",
        unit: property.unit || "",
        neighborhood: property.neighborhood || "",
        borough: property.borough || "",
        zipcode: property.zipcode || "",
        price: property.price || 0,
        bedrooms: property.bedrooms || "",
        bathrooms: property.bathrooms || "",
        squareFeet: property.squareFeet || 0,
        propertyType: property.propertyType || "",
        listingType: property.listingType || "",
        status: property.status || "",
        description: property.description || "",
        amenities: property.amenities || "",
        features: property.features || "",
        videoUrl: property.videoUrl || "",
        matterportUrl: property.matterportUrl || "",
        yearBuilt: property.yearBuilt || 0,
        roomCount: property.roomCount || "",
        daysOnMarket: property.daysOnMarket || 0,
        maintenance: property.maintenance || 0,
        maintenanceFee: property.maintenanceFee || 0,
        commonCharges: property.commonCharges || 0,
        taxAnnualAmount: property.taxAnnualAmount || 0,
      });
    }
  }, [property]);

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploadingImages(true);
    const newImages: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file.type.startsWith('image/')) {
          toast.error(`${file.name} is not an image file`);
          continue;
        }

        // Upload to server
        const formData = new FormData();
        formData.append('file', file);
        formData.append('propertyId', propertyId!.toString());

        const response = await fetch('/api/upload-property-image', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Failed to upload ${file.name}`);
        }

        const data = await response.json();
        newImages.push(data.url);
      }

      setUploadedImages((prev) => [...prev, ...newImages]);
      toast.success(`${newImages.length} image(s) uploaded successfully`);
    } catch (error) {
      toast.error('Failed to upload images');
      console.error(error);
    } finally {
      setUploadingImages(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyId) return;

    updateProperty.mutate({
      id: propertyId,
      data: {
        ...formData,
        localImages: JSON.stringify(uploadedImages),
      },
    });
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Check authentication
  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              {!isAuthenticated
                ? "Please sign in to access this page."
                : "You don't have admin permissions."}
            </p>
            {!isAuthenticated ? (
              <a href={getLoginUrl()}>
                <Button size="lg">Sign In</Button>
              </a>
            ) : (
              <Button onClick={() => setLocation("/")}>Go Home</Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
            <Button onClick={() => setLocation("/admin/properties")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Properties
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => setLocation("/admin/properties")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Properties
          </Button>
          <h1 className="text-3xl font-bold">Edit Property</h1>
          <p className="text-muted-foreground mt-2">{property.address}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="buildingAddress">Building Address</Label>
                  <Input
                    id="buildingAddress"
                    value={formData.buildingAddress}
                    onChange={(e) => handleChange("buildingAddress", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={formData.unit}
                    onChange={(e) => handleChange("unit", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="neighborhood">Neighborhood</Label>
                  <Input
                    id="neighborhood"
                    value={formData.neighborhood}
                    onChange={(e) => handleChange("neighborhood", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="borough">Borough</Label>
                  <Input
                    id="borough"
                    value={formData.borough}
                    onChange={(e) => handleChange("borough", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="zipcode">ZIP Code</Label>
                <Input
                  id="zipcode"
                  value={formData.zipcode}
                  onChange={(e) => handleChange("zipcode", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleChange("price", parseFloat(e.target.value))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="squareFeet">Square Feet</Label>
                  <Input
                    id="squareFeet"
                    type="number"
                    value={formData.squareFeet}
                    onChange={(e) => handleChange("squareFeet", parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Input
                    id="bedrooms"
                    value={formData.bedrooms}
                    onChange={(e) => handleChange("bedrooms", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="bathrooms">Bathrooms</Label>
                  <Input
                    id="bathrooms"
                    value={formData.bathrooms}
                    onChange={(e) => handleChange("bathrooms", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="roomCount">Room Count</Label>
                  <Input
                    id="roomCount"
                    value={formData.roomCount}
                    onChange={(e) => handleChange("roomCount", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Input
                    id="propertyType"
                    value={formData.propertyType}
                    onChange={(e) => handleChange("propertyType", e.target.value)}
                    placeholder="e.g., Co-op, Condo, Townhouse"
                  />
                </div>
                <div>
                  <Label htmlFor="listingType">Listing Type</Label>
                  <Input
                    id="listingType"
                    value={formData.listingType}
                    onChange={(e) => handleChange("listingType", e.target.value)}
                    placeholder="e.g., For Rent, For Sale"
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Input
                    id="status"
                    value={formData.status}
                    onChange={(e) => handleChange("status", e.target.value)}
                    placeholder="e.g., Active, Pending"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="yearBuilt">Year Built</Label>
                  <Input
                    id="yearBuilt"
                    type="number"
                    value={formData.yearBuilt}
                    onChange={(e) => handleChange("yearBuilt", parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="daysOnMarket">Days on Market</Label>
                  <Input
                    id="daysOnMarket"
                    type="number"
                    value={formData.daysOnMarket}
                    onChange={(e) => handleChange("daysOnMarket", parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Financial Details */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maintenance">Monthly Maintenance (Co-ops)</Label>
                  <Input
                    id="maintenance"
                    type="number"
                    value={formData.maintenance}
                    onChange={(e) => handleChange("maintenance", parseFloat(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="maintenanceFee">Maintenance Fee</Label>
                  <Input
                    id="maintenanceFee"
                    type="number"
                    value={formData.maintenanceFee}
                    onChange={(e) => handleChange("maintenanceFee", parseFloat(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="commonCharges">Common Charges (Condos)</Label>
                  <Input
                    id="commonCharges"
                    type="number"
                    value={formData.commonCharges}
                    onChange={(e) => handleChange("commonCharges", parseFloat(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="taxAnnualAmount">Annual Property Tax</Label>
                  <Input
                    id="taxAnnualAmount"
                    type="number"
                    value={formData.taxAnnualAmount}
                    onChange={(e) => handleChange("taxAnnualAmount", parseFloat(e.target.value))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Amenities & Features */}
          <Card>
            <CardHeader>
              <CardTitle>Amenities & Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="amenities">Amenities (JSON)</Label>
                <Textarea
                  id="amenities"
                  value={formData.amenities}
                  onChange={(e) => handleChange("amenities", e.target.value)}
                  rows={3}
                  placeholder='e.g., ["Doorman", "Gym", "Elevator"]'
                />
              </div>

              <div>
                <Label htmlFor="features">Features (JSON)</Label>
                <Textarea
                  id="features"
                  value={formData.features}
                  onChange={(e) => handleChange("features", e.target.value)}
                  rows={3}
                  placeholder='e.g., ["Hardwood Floors", "Dishwasher"]'
                />
              </div>
            </CardContent>
          </Card>

          {/* Media */}
          <Card>
            <CardHeader>
              <CardTitle>Media</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Image Upload Section */}
              <div>
                <Label>Property Images</Label>
                <div className="mt-2 space-y-4">
                  {/* Upload Button */}
                  <div className="flex items-center gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={uploadingImages}
                      onClick={() => document.getElementById('image-upload')?.click()}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {uploadingImages ? 'Uploading...' : 'Upload Images'}
                    </Button>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files)}
                    />
                    <span className="text-sm text-muted-foreground">
                      {uploadedImages.length} image(s)
                    </span>
                  </div>

                  {/* Image Grid */}
                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-4 gap-4">
                      {uploadedImages.map((url, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={url}
                            alt={`Property ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadedImages.length === 0 && (
                    <div className="border-2 border-dashed rounded-lg p-8 text-center text-muted-foreground">
                      <ImageIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No images uploaded yet</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="videoUrl">Video URL</Label>
                  <Input
                    id="videoUrl"
                    value={formData.videoUrl}
                    onChange={(e) => handleChange("videoUrl", e.target.value)}
                    placeholder="YouTube or Vimeo URL"
                  />
                </div>
                <div>
                  <Label htmlFor="matterportUrl">Matterport/3D Tour URL</Label>
                  <Input
                    id="matterportUrl"
                    value={formData.matterportUrl}
                    onChange={(e) => handleChange("matterportUrl", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation("/admin/properties")}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={updateProperty.isPending}>
              <Save className="h-4 w-4 mr-2" />
              {updateProperty.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
