import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AGENT_INFO } from "@/const";
import { Bed, Bath, Maximize, MapPin, Phone, Mail, Calendar, ChevronLeft, ChevronRight, Home, Building2, TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "wouter";
import { MapView } from "@/components/Map";
import { trackEvent } from "@/lib/analytics";
import { useEffect, useState } from "react";

export default function PropertyDetail() {
  const [, params] = useRoute("/properties/:slug");
  const slug = params?.slug || "";
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // All hooks must be called before any conditional returns
  const { data: property, isLoading, error } = trpc.properties.getBySlug.useQuery(slug, {
    enabled: !!slug,
  });

  // Track property view
  useEffect(() => {
    if (property) {
      trackEvent('property_view', {
        property_id: property.id,
        property_address: property.address,
        property_price: property.price,
        property_neighborhood: property.neighborhood || 'unknown',
        property_borough: property.borough || 'unknown',
      });
    }
  }, [property]);

  // Now handle conditional rendering after all hooks
  if (!slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <p className="text-muted-foreground mb-4">Invalid property URL.</p>
          <Link href="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The property you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = property.images ? JSON.parse(property.images) : [];
  const amenities = property.amenities ? JSON.parse(property.amenities) : [];
  const features = property.features ? JSON.parse(property.features) : [];
  const transitStations = property.transitStations ? JSON.parse(property.transitStations) : [];
  const rentalHistory = property.rentalHistory ? JSON.parse(property.rentalHistory) : [];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="relative aspect-[21/9] bg-muted">
          <img
            src={images[currentImageIndex]}
            alt={`${property.address} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium">
                {currentImageIndex + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}

      <div className="container py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/properties">
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Back to Properties
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{property.address}</h1>
              
              <div className="flex items-center gap-2 text-lg text-muted-foreground mb-4">
                <MapPin className="h-5 w-5" />
                <span>
                  {[property.neighborhood, property.borough, property.zipcode]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <div className="text-4xl font-bold text-primary">
                  ${property.price.toLocaleString()}
                </div>
                <div className="text-xl text-muted-foreground">
                  {property.listingType === 'sale' ? '' : '/mo'}
                </div>
                <Badge variant="secondary" className="ml-2">
                  {property.listingType === 'sale' ? 'For Sale' : 'For Rent'}
                </Badge>
              </div>

              {/* Key Stats */}
              <div className="flex flex-wrap gap-6 text-lg pb-6 border-b">
                {property.squareFeet && (
                  <div className="flex items-center gap-2">
                    <Maximize className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.squareFeet} ft²</span>
                  </div>
                )}
                {property.roomCount && (
                  <div className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.roomCount} rooms</span>
                  </div>
                )}
                {property.bedrooms && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.bedrooms} bed{property.bedrooms !== "1" ? "s" : ""}</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.bathrooms} bath{property.bathrooms !== "1" ? "s" : ""}</span>
                  </div>
                )}
                {property.propertyType && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.propertyType}</span>
                  </div>
                )}
              </div>

              {/* Days on Market */}
              {property.daysOnMarket && (
                <div className="mt-4 text-sm text-muted-foreground">
                  Days on market: <span className="font-semibold">{property.daysOnMarket} days</span>
                </div>
              )}
            </div>

            {/* About Section */}
            {property.description && (
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                    {property.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Home Features */}
            {features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Home features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {features.map((feature: string, idx: number) => (
                      <li key={idx} className="text-muted-foreground">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Building Amenities */}
            {amenities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Building amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Services and facilities</h3>
                      <ul className="space-y-2">
                        {amenities.map((amenity: string, idx: number) => (
                          <li key={idx} className="text-muted-foreground">
                            {amenity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Building Info */}
            {property.buildingAddress && (
              <Card>
                <CardHeader>
                  <CardTitle>About the building</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{property.buildingAddress}</h3>
                      <p className="text-muted-foreground">
                        {property.buildingAddress}, {property.borough}, NY {property.zipcode}
                      </p>
                    </div>
                    {property.propertyType && (
                      <p className="text-muted-foreground">
                        {property.propertyType} building in {property.neighborhood}
                      </p>
                    )}
                    {property.yearBuilt && (
                      <div className="flex gap-6 text-sm">
                        <div>
                          <span className="text-muted-foreground">Built:</span>{" "}
                          <span className="font-semibold">{property.yearBuilt}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Property History */}
            {property.daysOnMarket && (
              <Card>
                <CardHeader>
                  <CardTitle>Property history</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Days on market</span>
                      <span className="font-semibold">{property.daysOnMarket} days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Transit */}
            {transitStations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Transit</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transitStations.map((station: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            {station.routes && station.routes.length > 0 && (
                              <div className="flex gap-1">
                                {station.routes.map((route: string, rIdx: number) => (
                                  <Badge key={rIdx} variant="outline" className="font-mono font-bold">
                                    {route}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            <span className="font-medium">at {station.name}</span>
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{station.distance}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Location Map */}
            {property.latitude && property.longitude && (
              <Card>
                <CardHeader>
                  <CardTitle>Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <MapView
                    className="h-[400px] rounded-lg"
                    initialCenter={{
                      lat: parseFloat(property.latitude),
                      lng: parseFloat(property.longitude)
                    }}
                    initialZoom={16}
                    onMapReady={(map) => {
                      // Property marker
                      const houseIcon = document.createElement('div');
                      houseIcon.innerHTML = '🏠';
                      houseIcon.style.fontSize = '32px';

                      new google.maps.marker.AdvancedMarkerElement({
                        map,
                        position: {
                          lat: parseFloat(property.latitude!),
                          lng: parseFloat(property.longitude!)
                        },
                        content: houseIcon,
                        title: property.address
                      });

                      // Transit markers
                      transitStations.forEach((station: any) => {
                        if (station.latitude && station.longitude) {
                          const trainIcon = document.createElement('div');
                          trainIcon.innerHTML = '🚇';
                          trainIcon.style.fontSize = '24px';

                          new google.maps.marker.AdvancedMarkerElement({
                            map,
                            position: {
                              lat: parseFloat(station.latitude),
                              lng: parseFloat(station.longitude)
                            },
                            content: trainIcon,
                            title: `${station.name} - ${station.routes?.join(', ')}`
                          });
                        }
                      });
                    }}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Contact Agent */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Contact agent</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {property.listingType === 'sale' ? "Seller's agent" : "Listing agent"}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center pb-4 border-b">
                  <div className="font-semibold text-lg">{AGENT_INFO.name}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.title}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.company}</div>
                </div>

                <div className="space-y-3">
                  <a 
                    href={`tel:${AGENT_INFO.phone}`}
                    onClick={() => trackEvent('phone_click', { 
                      source: 'property_detail', 
                      property_id: property.id 
                    })}
                  >
                    <Button className="w-full gap-2" size="lg">
                      <Phone className="h-4 w-4" />
                      Show phone number
                    </Button>
                  </a>

                  <a 
                    href={`mailto:${AGENT_INFO.email}?subject=Inquiry about ${property.address}`}
                    onClick={() => trackEvent('email_click', { 
                      source: 'property_detail', 
                      property_id: property.id 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      <Mail className="h-4 w-4" />
                      Email
                    </Button>
                  </a>

                  <a 
                    href={AGENT_INFO.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('calendly_click', { 
                      source: 'property_detail', 
                      property_id: property.id 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      <Calendar className="h-4 w-4" />
                      Schedule showing
                    </Button>
                  </a>
                </div>

                <Separator />

                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Property ID: {property.id}</p>
                  <p>Listing by {AGENT_INFO.company}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
