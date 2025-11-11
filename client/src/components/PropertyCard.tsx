import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, Train, Calendar } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface PropertyCardProps {
  property: {
    id: number;
    slug: string;
    address: string;
    neighborhood?: string | null;
    borough?: string | null;
    price: number;
    bedrooms?: string | null;
    bathrooms?: string | null;
    squareFeet?: number | null;
    images?: string | null;
    localImage?: string | null;
    localImages?: string | null;
    rented: number;
    featured: number;
    daysOnMarket?: number | null;
    transitStations?: string | null;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  // Try to get images from multiple sources
  let imageUrl = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800";
  
  if (property.localImage) {
    imageUrl = property.localImage;
  } else if (property.localImages) {
    const localImages = JSON.parse(property.localImages);
    if (localImages.length > 0) {
      imageUrl = localImages[0];
    }
  } else if (property.images) {
    const images = JSON.parse(property.images);
    if (images.length > 0) {
      imageUrl = images[0];
    }
  }

  // Parse transit stations
  const transitStations = property.transitStations ? JSON.parse(property.transitStations) : [];
  const hasTransit = transitStations.length > 0;

  const handleClick = () => {
    trackEvent('property_click', {
      property_id: property.id,
      property_address: property.address,
      property_price: property.price,
      property_neighborhood: property.neighborhood || 'unknown',
      property_borough: property.borough || 'unknown',
    });
  };

  return (
    <Link href={`/properties/${property.slug}`} onClick={handleClick}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imageUrl}
            alt={property.address}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Status Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {property.featured === 1 && (
              <Badge className="bg-amber-500 text-white hover:bg-amber-600 shadow-lg">
                ⭐ Featured
              </Badge>
            )}
            {property.neighborhood && (
              <Badge variant="secondary" className="bg-white/90 text-foreground shadow-lg backdrop-blur-sm">
                <MapPin className="h-3 w-3 mr-1" />
                {property.neighborhood}
              </Badge>
            )}
          </div>

          {/* Rented Banner */}
          {property.rented === 1 && (
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-2 font-bold transform rotate-12 translate-x-8 translate-y-4 shadow-lg">
              RENTED
            </div>
          )}

          {/* Days on Market */}
          {!property.rented && property.daysOnMarket !== null && property.daysOnMarket !== undefined && (
            <Badge className="absolute bottom-4 right-4 bg-blue-500 text-white shadow-lg">
              <Calendar className="h-3 w-3 mr-1" />
              {property.daysOnMarket} {property.daysOnMarket === 1 ? 'day' : 'days'}
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          <div className="mb-2">
            <h3 className="font-serif text-lg font-bold text-foreground mb-1">
              {property.address}
            </h3>
            {property.borough && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{property.borough}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="text-2xl font-bold text-primary">
              ${property.price.toLocaleString()}
              <span className="text-sm text-muted-foreground font-normal">/mo</span>
            </div>
            {hasTransit && (
              <Badge variant="outline" className="flex items-center gap-1">
                <Train className="h-3 w-3" />
                <span className="text-xs">Transit</span>
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {property.bedrooms && (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms} Bed</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms} Bath</span>
              </div>
            )}
            {property.squareFeet && (
              <div className="flex items-center gap-1">
                <Maximize className="h-4 w-4" />
                <span>{property.squareFeet.toLocaleString()} sqft</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
