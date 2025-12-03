import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { MapPin, Bed, Bath, Maximize, Calendar, Building2, ChevronLeft, ChevronRight, X, Phone, Mail, MessageSquare, Video } from "lucide-react";
import { useState, useEffect } from "react";
import { AGENT_INFO } from "@/const";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const { data: property, isLoading, error } = trpc.properties.getBySlug.useQuery(
    slug || "",
    { enabled: !!slug }
  );

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Handle keyboard navigation in carousel
  useEffect(() => {
    if (!isCarouselOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevCarouselImage();
      } else if (e.key === "ArrowRight") {
        nextCarouselImage();
      } else if (e.key === "Escape") {
        setIsCarouselOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCarouselOpen, carouselIndex]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading property...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Property Not Found</h1>
          <p className="text-muted-foreground mb-4">The property you're looking for doesn't exist.</p>
          <Link href="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Parse images
  const images: string[] = [];
  if (property.localImages) {
    try {
      const localImages = JSON.parse(property.localImages);
      images.push(...localImages);
    } catch (e) {
      console.error("Error parsing localImages:", e);
    }
  }
  if (property.localImage && !images.includes(property.localImage)) {
    images.push(property.localImage);
  }
  if (property.images && images.length === 0) {
    try {
      const remoteImages = JSON.parse(property.images);
      images.push(...remoteImages);
    } catch (e) {
      console.error("Error parsing images:", e);
    }
  }

  // Create carousel items (images + video if exists)
  const carouselItems: Array<{ type: "image" | "video"; url: string }> = images.map(img => ({ type: "image", url: img }));
  if (property.videoUrl) {
    carouselItems.push({ type: "video", url: property.videoUrl });
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openCarousel = (index: number) => {
    setCarouselIndex(index);
    setIsCarouselOpen(true);
  };

  const nextCarouselImage = () => {
    setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const prevCarouselImage = () => {
    setCarouselIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  // Parse amenities
  let amenities: string[] = [];
  if (property.amenities) {
    try {
      amenities = JSON.parse(property.amenities);
    } catch (e) {
      console.error("Error parsing amenities:", e);
    }
  }

  // Parse transit stations
  let transitStations: Array<{ name: string; routes: string[]; distance: number }> = [];
  if (property.transitStations) {
    try {
      transitStations = JSON.parse(property.transitStations);
    } catch (e) {
      console.error("Error parsing transitStations:", e);
    }
  }

  // Get watermark text
  const getWatermarkText = () => {
    if (property.rented === 1 || property.status === "rented") return "Rented";
    if (property.status === "sold") return "Sold";
    if (property.listingType === "sale") return "For Sale";
    return "For Rent";
  };

  // Get watermark color
  const getWatermarkColor = () => {
    const status = getWatermarkText();
    if (status === "Rented") return "bg-yellow-600";
    if (status === "Sold") return "bg-gray-700";
    if (status === "For Sale") return "bg-blue-600";
    return "bg-green-600";
  };

  // Format amenity text
  const formatAmenity = (amenity: string) => {
    return amenity
      .replace(/_/g, " ")
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  // Get subway line color
  const getSubwayLineColor = (line: string) => {
    const colors: Record<string, string> = {
      "1": "bg-red-600", "2": "bg-red-600", "3": "bg-red-600",
      "4": "bg-green-600", "5": "bg-green-600", "6": "bg-green-600",
      "7": "bg-purple-600",
      "A": "bg-blue-600", "C": "bg-blue-600", "E": "bg-blue-600",
      "B": "bg-orange-600", "D": "bg-orange-600", "F": "bg-orange-600", "M": "bg-orange-600",
      "N": "bg-yellow-600", "Q": "bg-yellow-600", "R": "bg-yellow-600", "W": "bg-yellow-600",
      "G": "bg-lime-600",
      "J": "bg-amber-700", "Z": "bg-amber-700",
      "L": "bg-gray-500",
      "S": "bg-gray-600",
      "LIRR": "bg-indigo-600",
    };
    return colors[line] || "bg-gray-600";
  };

  // Extract video ID from YouTube URL
  const getYouTubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="relative aspect-[3/2] bg-muted cursor-pointer" onClick={() => openCarousel(currentImageIndex)}>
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
          
          {/* Click to view hint */}
          <div className="absolute bottom-4 right-4 z-10 bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium">
            Click to view gallery
          </div>
          
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition z-10"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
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

      {/* Carousel Modal */}
      <Dialog open={isCarouselOpen} onOpenChange={setIsCarouselOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black">
          <DialogTitle className="sr-only">Property Image Gallery</DialogTitle>
          <div className="relative w-full h-[95vh] flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={() => setIsCarouselOpen(false)}
              className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Current item */}
            {carouselItems[carouselIndex] ? (
              carouselItems[carouselIndex].type === "image" ? (
                <img
                  src={carouselItems[carouselIndex].url}
                  alt={`${property.address} - Image ${carouselIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8">
                  <iframe
                    src={getYouTubeEmbedUrl(carouselItems[carouselIndex].url)}
                    className="w-full max-w-5xl aspect-video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white text-lg">No media available</p>
              </div>
            )}

            {/* Navigation */}
            {carouselItems.length > 1 && (
              <>
                <button
                  onClick={prevCarouselImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition z-40"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  onClick={nextCarouselImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition z-40"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-full text-lg font-medium z-40">
                  {carouselIndex + 1} / {carouselItems.length}
                  {carouselItems[carouselIndex]?.type === "video" && " (Video)"}
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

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
            {/* Property Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">${property.price.toLocaleString()}</h1>
                  <div className="flex items-center gap-4 text-lg text-muted-foreground mb-2">
                    {property.bedrooms && (
                      <span className="flex items-center gap-1">
                        <Bed className="h-5 w-5" />
                        {property.bedrooms} bd
                      </span>
                    )}
                    {property.bathrooms && (
                      <span className="flex items-center gap-1">
                        <Bath className="h-5 w-5" />
                        {property.bathrooms} ba
                      </span>
                    )}
                    {property.squareFeet && (
                      <span className="flex items-center gap-1">
                        <Maximize className="h-5 w-5" />
                        {property.squareFeet.toLocaleString()} sqft
                      </span>
                    )}
                    {getWatermarkText() && (
                      <span className="font-semibold">- {getWatermarkText()}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span>{property.address}</span>
                  </div>
                  {property.neighborhood && (
                    <p className="text-muted-foreground mt-1">
                      {property.neighborhood}{property.borough && `, ${property.borough}`}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                {property.featured === 1 && (
                  <Badge variant="secondary" className="bg-amber-500 text-white">
                    ⭐ Featured
                  </Badge>
                )}
                {property.propertyType && (
                  <Badge variant="outline">{property.propertyType}</Badge>
                )}
                {property.listingType && (
                  <Badge variant="outline">
                    {property.listingType === "sale" ? "For Sale" : "For Rent"}
                  </Badge>
                )}
              </div>
            </div>

            <Separator />

            {/* Description */}
            {property.description && (
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{property.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Video Embed Section */}
            {property.videoUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Video Tour
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video">
                    <iframe
                      src={getYouTubeEmbedUrl(property.videoUrl)}
                      className="w-full h-full rounded-lg"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Matterport Virtual Tour */}
            {property.matterportUrl && (
              <Card>
                <CardHeader>
                  <CardTitle>Virtual Tour</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video">
                    <iframe
                      src={property.matterportUrl}
                      className="w-full h-full rounded-lg"
                      allowFullScreen
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Amenities & Features */}
            {amenities.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Home Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary"></div>
                        <span>{formatAmenity(amenity)}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {property.yearBuilt && (
                    <div>
                      <p className="text-sm text-muted-foreground">Year Built</p>
                      <p className="font-medium">{property.yearBuilt}</p>
                    </div>
                  )}
                  {property.daysOnMarket && (
                    <div>
                      <p className="text-sm text-muted-foreground">Days on Market</p>
                      <p className="font-medium">{property.daysOnMarket} days</p>
                    </div>
                  )}
                  {property.roomCount && (
                    <div>
                      <p className="text-sm text-muted-foreground">Total Rooms</p>
                      <p className="font-medium">{property.roomCount}</p>
                    </div>
                  )}
                  {property.propertyType && (
                    <div>
                      <p className="text-sm text-muted-foreground">Property Type</p>
                      <p className="font-medium">{property.propertyType}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Building Info */}
            {property.buildingAddress && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    About the Building
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold">{property.buildingAddress}</p>
                      <p className="text-sm text-muted-foreground">
                        {property.buildingAddress.replace(/,\s*,/g, ",")}
                      </p>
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
                    <div className="grid grid-cols-1 gap-3">
                      <div className="grid grid-cols-12 gap-2 text-sm font-semibold text-muted-foreground pb-2 border-b">
                        <div className="col-span-5">Lines</div>
                        <div className="col-span-4">Station</div>
                        <div className="col-span-3 text-right">Distance (mi)</div>
                      </div>
                      {transitStations.slice(0, 5).map((station, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-center">
                          <div className="col-span-5 flex flex-wrap gap-1">
                            {station.routes?.map((route, idx) => (
                              <Badge
                                key={idx}
                                className={`${getSubwayLineColor(route)} text-white font-bold px-2 py-0.5 text-xs`}
                              >
                                {route}
                              </Badge>
                            ))}
                          </div>
                          <div className="col-span-4 text-sm">
                            {station.name}
                          </div>
                          <div className="col-span-3 text-sm text-right">
                            {station.distance ? Number(station.distance).toFixed(2) : "N/A"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Contact Agent */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Contact Agent</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Agent Photo */}
                <div className="flex flex-col items-center">
                  <img
                    src="/milton-headshot.jpg"
                    alt={AGENT_INFO.name}
                    className="w-32 h-32 rounded-full object-cover mb-3"
                    onError={(e) => {
                      e.currentTarget.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(AGENT_INFO.name) + "&size=128&background=0D8ABC&color=fff";
                    }}
                  />
                  <h3 className="font-semibold text-lg">{AGENT_INFO.name}</h3>
                  <p className="text-sm text-muted-foreground text-center">{AGENT_INFO.title}</p>
                  <p className="text-sm text-muted-foreground text-center">{AGENT_INFO.company}</p>
                </div>

                {/* Contact Buttons */}
                <div className="space-y-2">
                  <Button className="w-full gap-2" asChild>
                    <a href={`tel:${AGENT_INFO.phone}`}>
                      <Phone className="h-4 w-4" />
                      {AGENT_INFO.phone}
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a href={`mailto:${AGENT_INFO.email}`}>
                      <Mail className="h-4 w-4" />
                      Email
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a href={`https://wa.me/${AGENT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a href={AGENT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer">
                      <Calendar className="h-4 w-4" />
                      Schedule Showing
                    </a>
                  </Button>
                </div>

                <Separator />

                {/* Social Links */}
                <div>
                  <p className="text-sm font-semibold mb-3">Follow Me</p>
                  <div className="flex gap-3 justify-center">
                    <a href={AGENT_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                      <FaInstagram className="h-5 w-5" />
                    </a>
                    <a href={AGENT_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                      <FaFacebook className="h-5 w-5" />
                    </a>
                    <a href={AGENT_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                      <FaLinkedin className="h-5 w-5" />
                    </a>
                    <a href={AGENT_INFO.social.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                      <FaYoutube className="h-5 w-5" />
                    </a>
                    <a href={AGENT_INFO.social.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                      <FaTwitter className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
