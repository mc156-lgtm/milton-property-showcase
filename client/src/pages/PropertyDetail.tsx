import { Link, useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { MapPin, Bed, Bath, Maximize, ChevronLeft, ChevronRight, X, Phone, Mail, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { AGENT_INFO } from "@/const";

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { data: property, isLoading, error } = trpc.properties.getBySlug.useQuery(
    slug || "",
    { enabled: !!slug }
  );

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Handle keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevImage();
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentImageIndex]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-500 text-sm uppercase tracking-wider">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Property Not Found</h1>
          <p className="text-gray-500 mb-6">The property you're looking for doesn't exist.</p>
          <Link href="/">
            <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all">
              Back to Home
            </button>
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

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Lightbox */}
      {lightboxOpen && images.length > 0 && (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col">
          <div className="flex justify-between items-center p-4 text-white bg-black/50 absolute top-0 w-full z-10">
            <span className="font-bold text-sm uppercase tracking-wider">
              {currentImageIndex + 1} / {images.length}
            </span>
            <button onClick={() => setLightboxOpen(false)} className="hover:text-red-600 transition-colors">
              <X size={32} />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center relative bg-black">
            <button 
              onClick={prevImage}
              className="absolute left-4 text-white hover:text-red-600 transition-colors z-10 p-2 bg-black/20 rounded-full"
            >
              <ChevronLeft size={48} />
            </button>
            <img 
              src={images[currentImageIndex]} 
              alt="Property" 
              className="max-h-full max-w-full object-contain"
            />
            <button 
              onClick={nextImage}
              className="absolute right-4 text-white hover:text-red-600 transition-colors z-10 p-2 bg-black/20 rounded-full"
            >
              <ChevronRight size={48} />
            </button>
          </div>
        </div>
      )}

      {/* Hero Image Gallery */}
      <div className="relative h-[60vh] bg-gray-100">
        {/* Back Button */}
        <Link href="/">
          <button className="absolute top-6 left-6 z-20 bg-white/90 backdrop-blur text-gray-900 px-4 py-2 rounded-sm shadow-lg font-bold text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft size={16} /> Back
          </button>
        </Link>

        {/* Status Badge */}
        <div className="absolute top-6 right-6 z-20">
          <span className={`px-4 py-2 text-sm font-bold uppercase tracking-wider text-white rounded-sm shadow-md ${
            property.status === 'Active' ? 'bg-green-600' : 
            property.status === 'In Contract' ? 'bg-yellow-500' : 
            ['Sold', 'Rented'].includes(property.status) ? 'bg-red-600' : 'bg-gray-500'
          }`}>
            {property.status}
          </span>
        </div>

        {/* View All Photos Button */}
        {images.length > 0 && (
          <button 
            onClick={() => openLightbox(0)}
            className="absolute bottom-6 right-6 z-20 bg-white text-gray-900 px-4 py-2 rounded-sm shadow-lg font-bold text-sm uppercase tracking-wider hover:bg-red-600 hover:text-white transition-colors"
          >
            View All {images.length} Photos
          </button>
        )}

        {/* Image Grid */}
        {images.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 h-full gap-1">
            <div 
              className="h-full relative group overflow-hidden bg-gray-200 cursor-pointer" 
              onClick={() => openLightbox(0)}
            >
              <img 
                src={images[0]} 
                alt={property.address} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-2 gap-1 h-full">
                {images.slice(1, 5).map((img, idx) => (
                  <div 
                    key={idx} 
                    className="w-full h-full relative group overflow-hidden bg-gray-200 cursor-pointer" 
                    onClick={() => openLightbox(idx + 1)}
                  >
                    <img 
                      src={img} 
                      alt={`Detail ${idx}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <p className="text-gray-400 text-sm uppercase tracking-wider">No images available</p>
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Price & Address */}
            <div className="mb-12">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
                    ${property.price?.toLocaleString()}
                    {property.listingType === 'Rental' && <span className="text-2xl">/mo</span>}
                  </h1>
                  <p className="text-xl text-gray-700 mb-2">{property.address}</p>
                  <p className="text-sm text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <MapPin size={16} /> {property.neighborhood}
                  </p>
                </div>
              </div>

              {/* Property Stats */}
              <div className="flex items-center gap-8 py-6 border-y border-gray-200">
                {property.bedrooms && (
                  <div className="flex items-center gap-2">
                    <Bed size={20} className="text-gray-400" />
                    <span className="text-lg font-medium">{property.bedrooms}</span>
                    <span className="text-sm text-gray-500 uppercase tracking-wider">Bed</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-2">
                    <Bath size={20} className="text-gray-400" />
                    <span className="text-lg font-medium">{property.bathrooms}</span>
                    <span className="text-sm text-gray-500 uppercase tracking-wider">Bath</span>
                  </div>
                )}
                {property.squareFeet && property.squareFeet > 1 && (
                  <div className="flex items-center gap-2">
                    <Maximize size={20} className="text-gray-400" />
                    <span className="text-lg font-medium">{property.squareFeet.toLocaleString()}</span>
                    <span className="text-sm text-gray-500 uppercase tracking-wider">Sq Ft</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            {property.description && (
              <div className="mb-12">
                <h2 className="text-2xl font-serif text-gray-900 mb-6">About This Property</h2>
                <div className="prose prose-lg text-gray-600 leading-relaxed">
                  <p>{property.description}</p>
                </div>
              </div>
            )}

            {/* Property Details Grid */}
            <div className="mb-12">
              <h2 className="text-2xl font-serif text-gray-900 mb-6">Property Details</h2>
              <div className="grid grid-cols-2 gap-6">
                {property.propertyType && (
                  <div className="border-b border-gray-200 pb-4">
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Property Type</p>
                    <p className="text-base font-medium text-gray-900">{property.propertyType}</p>
                  </div>
                )}
                {property.listingType && (
                  <div className="border-b border-gray-200 pb-4">
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Listing Type</p>
                    <p className="text-base font-medium text-gray-900">{property.listingType}</p>
                  </div>
                )}
                {property.yearBuilt && (
                  <div className="border-b border-gray-200 pb-4">
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">Year Built</p>
                    <p className="text-base font-medium text-gray-900">{property.yearBuilt}</p>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* Contact Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-gray-50 p-8 rounded-sm">
                <div className="text-center mb-8">
                  <img 
                    src="/milton-headshot.jpg" 
                    alt={AGENT_INFO.name} 
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">{AGENT_INFO.name}</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Licensed Associate Real Estate Broker</p>
                </div>

                <div className="space-y-4">
                  <a 
                    href={`tel:${AGENT_INFO.phone}`}
                    className="w-full bg-red-600 text-white py-3 px-6 rounded-sm font-bold text-sm uppercase tracking-wider hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone size={16} /> Call Now
                  </a>
                  <a 
                    href={`mailto:${AGENT_INFO.email}`}
                    className="w-full border-2 border-gray-900 text-gray-900 py-3 px-6 rounded-sm font-bold text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail size={16} /> Email
                  </a>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-xs text-gray-500 text-center">
                    Contact me for more information about this property or to schedule a showing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
