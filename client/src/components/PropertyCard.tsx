import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { APP_LOGO } from "@/const";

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
    status?: string | null;
    listingType?: string | null;
    propertyType?: string | null;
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

  // Determine status text
  const getStatusText = () => {
    if (property.rented === 1 || property.status === "rented") return "Rented";
    if (property.status === "sold") return "Sold";
    return null;
  };

  const statusText = getStatusText();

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
          
          {/* Status Badge - Top Left (only if sold/rented) */}
          {statusText && (
            <div className="absolute top-3 left-3 z-10">
              <Badge 
                className={`${
                  statusText === "Rented" 
                    ? "bg-yellow-600 hover:bg-yellow-700" 
                    : "bg-gray-700 hover:bg-gray-800"
                } text-white shadow-lg font-semibold`}
              >
                {statusText}
              </Badge>
            </div>
          )}


        </div>

        <CardContent className="p-4 space-y-2">
          {/* Price */}
          <div className="text-3xl font-bold">
            ${property.price.toLocaleString()}
          </div>

          {/* Property Details with Status */}
          <div className="text-base text-muted-foreground">
            {[
              property.bedrooms && `${property.bedrooms} bd${property.bedrooms !== "1" ? "s" : ""}`,
              property.bathrooms && `${property.bathrooms} ba`,
              property.squareFeet && `${property.squareFeet.toLocaleString()} sqft`,
              statusText && `${statusText}`
            ].filter(Boolean).join(" | ")}
          </div>

          {/* Address */}
          <div className="text-base font-medium text-foreground">
            {property.address}
          </div>

          {/* Broker Info */}
          <div className="text-sm text-muted-foreground uppercase">
            KELLER WILLIAMS NYC
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
