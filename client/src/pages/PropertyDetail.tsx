import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AGENT_INFO } from "@/const";
import { Bed, Bath, Maximize, MapPin, Phone, Mail, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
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
    enabled: !!slug, // Only run query if slug exists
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
          <p className="text-muted-foreground mb-4">
            Invalid property URL.
          </p>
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
    <div className="min-h-screen">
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
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
            </>
          )}
          {property.rented === 1 && (
            <div className="absolute top-8 right-8 bg-primary text-primary-foreground px-6 py-3 font-bold text-lg transform rotate-12">
              RENTED
            </div>
          )}
        </div>
      )}

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {property.address}
                  </h1>
                  {(property.neighborhood || property.borough) && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {[property.neighborhood, property.borough, property.zipcode]
                          .filter(Boolean)
                          .join(", ")}
                  </span>
                </div>
              )}
              {/* Listing Broker Disclosure - NYS DOS Compliance */}
              <div className="mt-2 text-sm text-muted-foreground">
                Listing Provided by {AGENT_INFO.name}, {AGENT_INFO.title} | {AGENT_INFO.company}
              </div>
            </div>
            <div className="text-right">
                  <div className="text-3xl font-bold text-primary">
                    ${property.price.toLocaleString()}
                    <span className="text-base text-muted-foreground font-normal">/mo</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-lg">
                {property.bedrooms && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-primary" />
                    <span>{property.bedrooms} Bedroom{property.bedrooms !== "1" ? "s" : ""}</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-primary" />
                    <span>{property.bathrooms} Bathroom{property.bathrooms !== "1" ? "s" : ""}</span>
                  </div>
                )}
                {property.squareFeet && (
                  <div className="flex items-center gap-2">
                    <Maximize className="h-5 w-5 text-primary" />
                    <span>{property.squareFeet} sqft</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            {property.description && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Description</h2>
                  <p className="text-muted-foreground whitespace-pre-line">{property.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Amenities & Features */}
            {(amenities.length > 0 || features.length > 0) && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Amenities & Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {amenities.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-2">Amenities</h3>
                        <ul className="space-y-1">
                          {amenities.map((amenity: string, idx: number) => (
                            <li key={idx} className="text-muted-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{amenity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {features.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-2">Features</h3>
                        <ul className="space-y-1">
                          {features.map((feature: string, idx: number) => (
                            <li key={idx} className="text-muted-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Property Details */}
            {(property.yearBuilt || property.daysOnMarket || property.roomCount) && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Property Details</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {property.yearBuilt && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Year Built</div>
                        <div className="font-semibold">{property.yearBuilt}</div>
                      </div>
                    )}
                    {property.daysOnMarket && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Days on Market</div>
                        <div className="font-semibold">{property.daysOnMarket} days</div>
                      </div>
                    )}
                    {property.roomCount && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Total Rooms</div>
                        <div className="font-semibold">{property.roomCount}</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Transit Stations */}
            {transitStations.length > 0 && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Nearby Transit</h2>
                  <div className="space-y-3">
                    {transitStations.map((station: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                        <div>
                          <div className="font-semibold">{station.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {station.distance} miles away
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {station.routes && station.routes.map((route: string, rIdx: number) => (
                            <Badge key={rIdx} variant="outline" className="font-mono">
                              {route}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Location Map */}
            {property.latitude && property.longitude && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Location</h2>
                  <MapView
                    className="h-[400px] rounded-lg"
                    initialCenter={{
                      lat: parseFloat(property.latitude),
                      lng: parseFloat(property.longitude)
                    }}
                    initialZoom={16}
                    onMapReady={(map) => {
                      // Create custom house icon for property marker
                      const houseIcon = document.createElement('div');
                      houseIcon.innerHTML = '🏠';
                      houseIcon.style.fontSize = '32px';
                      houseIcon.style.cursor = 'pointer';

                      // Add property marker with house icon
                      new google.maps.marker.AdvancedMarkerElement({
                        map,
                        position: {
                          lat: parseFloat(property.latitude!),
                          lng: parseFloat(property.longitude!)
                        },
                        content: houseIcon,
                        title: property.address
                      });

                      // Add transit station markers with train icon
                      if (transitStations.length > 0) {
                        transitStations.forEach((station: any) => {
                          if (station.latitude && station.longitude) {
                            const trainIcon = document.createElement('div');
                            trainIcon.innerHTML = '🚇';
                            trainIcon.style.fontSize = '24px';
                            trainIcon.style.cursor = 'pointer';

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
                      }

                      // Search for nearby places
                      const service = new google.maps.places.PlacesService(map);
                      const location = new google.maps.LatLng(
                        parseFloat(property.latitude!),
                        parseFloat(property.longitude!)
                      );

                      // Find nearby restaurants, parks, and grocery stores with custom icons
                      const placeIcons: Record<string, string> = {
                        restaurant: '🍴',
                        park: '🌳',
                        supermarket: '🛒',
                        cafe: '☕'
                      };

                      ['restaurant', 'park', 'supermarket', 'cafe'].forEach(type => {
                        service.nearbySearch(
                          {
                            location,
                            radius: 500, // 500 meters
                            type: type
                          } as any,
                          (results, status) => {
                            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
                              results.slice(0, 3).forEach(place => {
                                if (place.geometry?.location) {
                                  const placeIcon = document.createElement('div');
                                  placeIcon.innerHTML = placeIcons[type] || '📍';
                                  placeIcon.style.fontSize = '20px';
                                  placeIcon.style.cursor = 'pointer';

                                  new google.maps.marker.AdvancedMarkerElement({
                                    map,
                                    position: place.geometry.location,
                                    content: placeIcon,
                                    title: place.name
                                  });
                                }
                              });
                            }
                          }
                        );
                      });
                    }}
                  />
                </CardContent>
              </Card>
            )}

            {/* Rental History */}
            {rentalHistory.length > 0 && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Rental History</h2>
                  <div className="space-y-3">
                    {rentalHistory.map((record: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                        <div>
                          <div className="font-semibold">${record.price?.toLocaleString()}/mo</div>
                          <div className="text-sm text-muted-foreground">
                            {record.date} • {record.status}
                          </div>
                        </div>
                        {record.priceChange && (
                          <Badge variant={record.priceChange > 0 ? "destructive" : "default"}>
                            {record.priceChange > 0 ? '+' : ''}{record.priceChange}%
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Video & Virtual Tour */}
            {(property.videoUrl || property.matterportUrl) && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="font-serif text-2xl font-bold mb-4">Media</h2>
                  {property.videoUrl && (
                    <div className="mb-4">
                      <h3 className="font-semibold mb-2">Video Tour</h3>
                      <div className="aspect-video">
                        <iframe
                          src={property.videoUrl}
                          className="w-full h-full rounded"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  )}
                  {property.matterportUrl && (
                    <div>
                      <h3 className="font-semibold mb-2">3D Virtual Tour</h3>
                      <div className="aspect-video">
                        <iframe
                          src={property.matterportUrl}
                          className="w-full h-full rounded"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Contact */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h2 className="font-serif text-2xl font-bold mb-4">Contact Agent</h2>
                
                <div className="mb-6 text-center">
                  <div className="font-semibold text-lg">{AGENT_INFO.name}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.title}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.company}</div>
                </div>

                <div className="space-y-3">
                  <a 
                    href={`tel:${AGENT_INFO.phone}`} 
                    className="block"
                    onClick={() => trackEvent('phone_click', { 
                      source: 'property_detail', 
                      property_id: property.id,
                      property_address: property.address 
                    })}
                  >
                    <Button className="w-full gap-2" variant="default">
                      <Phone className="h-4 w-4" />
                      Call {AGENT_INFO.phone}
                    </Button>
                  </a>

                  <a 
                    href={`mailto:${AGENT_INFO.email}?subject=Inquiry about ${property.address}`} 
                    className="block"
                    onClick={() => trackEvent('email_click', { 
                      source: 'property_detail', 
                      property_id: property.id,
                      property_address: property.address 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      <Mail className="h-4 w-4" />
                      Email Agent
                    </Button>
                  </a>

                  <a 
                    href={AGENT_INFO.calendlyUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block"
                    onClick={() => trackEvent('calendly_click', { 
                      source: 'property_detail', 
                      property_id: property.id,
                      property_address: property.address 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      <Calendar className="h-4 w-4" />
                      Schedule Showing
                    </Button>
                  </a>

                  <a 
                    href={`https://wa.me/${AGENT_INFO.whatsapp}?text=Hi, I'm interested in ${property.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    onClick={() => trackEvent('whatsapp_click', { 
                      source: 'property_detail', 
                      property_id: property.id,
                      property_address: property.address 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      WhatsApp
                    </Button>
                  </a>
                </div>

                <div className="mt-6 pt-6 border-t text-sm text-muted-foreground">
                  <p className="mb-2">Property ID: {property.id}</p>
                  {property.buildingAddress && property.buildingAddress !== property.address && (
                    <p className="mb-2">Building: {property.buildingAddress}</p>
                  )}
                  {property.unit && <p>Unit: {property.unit}</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
