import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AGENT_INFO } from "@/const";
import { Bed, Bath, Maximize, MapPin, Phone, Mail, Calendar, ChevronLeft, ChevronRight, Home, Building2 } from "lucide-react";
import { Link } from "wouter";
import { MapView } from "@/components/Map";
import { trackEvent } from "@/lib/analytics";
import { useEffect, useState } from "react";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube, FaTiktok, FaTwitter, FaWhatsapp } from "react-icons/fa";

// NYC Subway line colors (official MTA colors)
const SUBWAY_COLORS: Record<string, string> = {
  "1": "#EE352E", "2": "#EE352E", "3": "#EE352E",
  "4": "#00933C", "5": "#00933C", "6": "#00933C",
  "7": "#B933AD",
  "A": "#0039A6", "C": "#0039A6", "E": "#0039A6",
  "B": "#FF6319", "D": "#FF6319", "F": "#FF6319", "M": "#FF6319",
  "G": "#6CBE45",
  "J": "#996633", "Z": "#996633",
  "L": "#A7A9AC",
  "N": "#FCCC0A", "Q": "#FCCC0A", "R": "#FCCC0A", "W": "#FCCC0A",
  "S": "#808183",
  "LIRR": "#00985F",
  "Metro-North": "#0039A6",
};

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

  const images = property.localImages ? JSON.parse(property.localImages) : 
                 property.images ? JSON.parse(property.images) : [];
  const amenities = property.amenities ? JSON.parse(property.amenities) : [];
  const features = property.features ? JSON.parse(property.features) : [];
  const transitStations = property.transitStations ? JSON.parse(property.transitStations) : [];

  // Determine watermark
  const getWatermarkText = () => {
    if (property.rented === 1 || property.status === "rented") return "Rented";
    if (property.status === "sold") return "Sold";
    if (property.listingType === "sale") return "For Sale";
    return "For Rent";
  };

  const getWatermarkColor = () => {
    const watermark = getWatermarkText();
    if (watermark === "Rented") return "bg-yellow-500/80";
    if (watermark === "Sold") return "bg-gray-600/80";
    if (watermark === "For Sale") return "bg-blue-600/80";
    return "bg-green-600/80";
  };

  // Format amenity text
  const formatAmenity = (amenity: string) => {
    return amenity
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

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
          
          {/* Status Badge - Top Left */}
          <div className="absolute top-4 left-4 z-10">
            <div className={`${getWatermarkColor()} text-white px-4 py-2 text-lg font-bold shadow-lg rounded`}>
              {getWatermarkText()}
            </div>
          </div>
          
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition z-10"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition z-10"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium z-10">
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
                {(property.rented === 1 || property.status === "rented") && (
                  <Badge className="ml-2 bg-yellow-500 text-white hover:bg-yellow-600 ring-2 ring-yellow-300">
                    ⚠️ Rented
                  </Badge>
                )}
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
                        {formatAmenity(feature)}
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
                      <h3 className="font-semibold mb-3">Services and facilities</h3>
                      <ul className="space-y-2">
                        {amenities.map((amenity: string, idx: number) => (
                          <li key={idx} className="text-muted-foreground">
                            {formatAmenity(amenity)}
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
                        {[property.buildingAddress, property.borough, `NY ${property.zipcode}`]
                          .filter(Boolean)
                          .join(", ")}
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
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-2 font-semibold text-sm">Lines</th>
                          <th className="text-left py-2 px-2 font-semibold text-sm">Station</th>
                          <th className="text-right py-2 px-2 font-semibold text-sm">Distance (miles)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transitStations.map((station: any, idx: number) => (
                          <tr key={idx} className="border-b last:border-0">
                            <td className="py-3 px-2">
                              {station.routes && station.routes.length > 0 && (
                                <div className="flex gap-1 flex-wrap">
                                  {station.routes.map((route: string, rIdx: number) => (
                                    <div
                                      key={rIdx}
                                      className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                      style={{ backgroundColor: SUBWAY_COLORS[route] || '#808183' }}
                                    >
                                      {route}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-2">
                              <span className="font-medium">at {station.name}</span>
                            </td>
                            <td className="py-3 px-2 text-right text-sm text-muted-foreground">
                              {station.distance ? parseFloat(station.distance).toFixed(2) : 'N/A'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
                {/* Agent Photo */}
                <div className="flex justify-center">
                  <img 
                    src="/milton-headshot.jpg" 
                    alt={AGENT_INFO.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>

                <div className="text-center pb-4 border-b">
                  <div className="font-semibold text-lg">{AGENT_INFO.name}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.title}</div>
                  <div className="text-sm text-muted-foreground">{AGENT_INFO.company}</div>
                </div>

                {/* Phone Number */}
                <div className="text-center">
                  <a 
                    href={`tel:${AGENT_INFO.phone}`}
                    className="text-2xl font-bold text-primary hover:underline"
                    onClick={() => trackEvent('phone_click', { 
                      source: 'property_detail', 
                      property_id: property.id 
                    })}
                  >
                    {AGENT_INFO.phone}
                  </a>
                </div>

                <div className="space-y-3">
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

                  <a 
                    href={`https://wa.me/${AGENT_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { 
                      source: 'property_detail', 
                      property_id: property.id 
                    })}
                  >
                    <Button className="w-full gap-2" variant="outline">
                      <FaWhatsapp className="h-4 w-4" />
                      WhatsApp
                    </Button>
                  </a>
                </div>

                <Separator />

                {/* Social Media Icons */}
                <div>
                  <p className="text-sm font-semibold mb-3 text-center">Connect with me</p>
                  <div className="flex justify-center gap-3 flex-wrap">
                    <a 
                      href={AGENT_INFO.social.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="Instagram"
                    >
                      <FaInstagram />
                    </a>
                    <a 
                      href={AGENT_INFO.social.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="Facebook"
                    >
                      <FaFacebook />
                    </a>
                    <a 
                      href={AGENT_INFO.social.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin />
                    </a>
                    <a 
                      href={AGENT_INFO.social.youtube} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="YouTube"
                    >
                      <FaYoutube />
                    </a>
                    <a 
                      href={AGENT_INFO.social.tiktok} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="TikTok"
                    >
                      <FaTiktok />
                    </a>
                    <a 
                      href={AGENT_INFO.social.twitter} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-primary transition-colors"
                      aria-label="Twitter"
                    >
                      <FaTwitter />
                    </a>
                  </div>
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
