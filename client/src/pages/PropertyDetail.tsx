import { useParams, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Calendar, Train, Wallet, Share2, CheckCircle, Play } from "lucide-react";
import { useState, FormEvent } from "react";
import { APP_LOGO } from "@/const";
import { MapView } from "@/components/Map";

export default function PropertyDetail() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { data: property, isLoading, error } = trpc.properties.getBySlug.useQuery(
    slug || "",
    { enabled: !!slug }
  );

  const submitInquiry = trpc.contact.submitPropertyInquiry.useMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!property) return;
    setIsSubmitting(true);
    try {
      await submitInquiry.mutateAsync({
        ...formData,
        propertyAddress: property.address,
        propertySlug: property.slug,
      });
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Failed to send inquiry. Please try again or call (917) 416-7433.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading property...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const images = property.localImages ? JSON.parse(property.localImages) : [];
  const transitStations = property.transitStations ? JSON.parse(property.transitStations) : [];
  const openHouses = property.openHouses ? JSON.parse(property.openHouses) : [];
  const amenities = property.amenities ? JSON.parse(property.amenities) : [];

  // Helper function for subway line styling
  const getSubwayStyle = (line: string) => {
    const styles: Record<string, string> = {
      '1': 'bg-red-600 text-white',
      '2': 'bg-red-600 text-white',
      '3': 'bg-red-600 text-white',
      '4': 'bg-green-600 text-white',
      '5': 'bg-green-600 text-white',
      '6': 'bg-green-600 text-white',
      '7': 'bg-purple-600 text-white',
      'A': 'bg-blue-600 text-white',
      'C': 'bg-blue-600 text-white',
      'E': 'bg-blue-600 text-white',
      'B': 'bg-orange-500 text-white',
      'D': 'bg-orange-500 text-white',
      'F': 'bg-orange-500 text-white',
      'M': 'bg-orange-500 text-white',
      'N': 'bg-yellow-500 text-black',
      'Q': 'bg-yellow-500 text-black',
      'R': 'bg-yellow-500 text-black',
      'W': 'bg-yellow-500 text-black',
      'L': 'bg-gray-600 text-white',
      'G': 'bg-lime-600 text-white',
      'J': 'bg-brown-600 text-white',
      'Z': 'bg-brown-600 text-white',
    };
    return styles[line] || 'bg-gray-500 text-white';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Override */}
      <div className="fixed top-0 right-20 z-50 py-6 hidden md:flex gap-6 px-6">
        <Link href="/" className="text-white mix-blend-difference text-xs font-bold uppercase tracking-widest hover:underline">
          Back to Home
        </Link>
        <button
          onClick={handleShare}
          className="text-white mix-blend-difference text-xs font-bold uppercase tracking-widest hover:underline flex items-center gap-2"
        >
          {copied ? <CheckCircle size={14} /> : <Share2 size={14} />} Share
        </button>
      </div>

      {/* Hero Section with Gallery */}
      <header className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={images[currentImageIndex] || property.localImage || "/placeholder-property.jpg"}
            alt={property.address}
            className="w-full h-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Image Navigation */}
        {images.length > 1 && (
          <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {images.map((_: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImageIndex ? "bg-white w-8" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        <div className="relative h-full flex flex-col justify-center items-center text-center text-white px-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-8xl font-serif mb-6">
            {property.address.split(",")[0]}
          </h1>
          <p className="text-xl font-light tracking-wide mb-8">
            {property.neighborhood}, New York
          </p>
          <p className="text-xs font-bold uppercase tracking-[0.3em]">
            Keller Williams NYC
          </p>
        </div>

        {/* Open House Banner */}
        {openHouses.length > 0 && (
          <div className="absolute bottom-0 w-full bg-[#B40101] text-white text-center py-4 z-10">
            <div className="space-y-2">
              {openHouses.map((oh: any, idx: number) => (
                <p key={idx} className="text-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                  <Calendar size={18} /> Open House • {oh.date} {oh.startTime} - {oh.endTime}
                </p>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Property Stats Split Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[80vh]">
        <div className="lg:col-span-5 bg-[#F5F0EB] p-12 lg:p-24 flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-12 block">
            Your Home
          </span>

          <h2 className="text-4xl font-serif mb-8 text-gray-900">
            {property.propertyType
              ? property.propertyType.split(" ").map((word: string) => 
                  word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                ).join(" ")
              : "Residence"}{" "}
            <span className="text-2xl text-gray-600">
              {property.listingType === "Sale" ? "For Sale" : "For Rent"}
            </span>
          </h2>

          <div className="space-y-8 mb-12">
            <div>
              <span className="block text-3xl font-serif mb-1">{property.bedrooms || "Studio"}</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Bedrooms</span>
            </div>
            <div>
              <span className="block text-3xl font-serif mb-1">{property.bathrooms || "1"}</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Bathrooms</span>
            </div>
            {property.squareFeet && property.squareFeet > 1 && (
              <div>
                <span className="block text-3xl font-serif mb-1">
                  {property.squareFeet.toLocaleString()}
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-500">Square Feet</span>
              </div>
            )}
          </div>

          <div className="mt-auto">
            <p className="text-4xl font-serif text-gray-900">
              ${property.price.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 h-[50vh] lg:h-auto relative">
          <img
            src={images[1] || images[0] || property.localImage || "/placeholder-property.jpg"}
            className="absolute inset-0 w-full h-full object-cover"
            alt="Interior"
          />
        </div>
      </section>

      {/* Description Section */}
      {property.description && (
        <section className="py-32 px-6 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h3 className="text-4xl font-serif mb-8 leading-tight">
                {property.description.substring(0, 100)}...
              </h3>
            </div>
            <div className="prose prose-lg text-gray-600 leading-relaxed">
              <p>{property.description}</p>
            </div>
          </div>

          <div className="mt-32 border-t border-gray-300 pt-16 grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="text-center border-r border-gray-300 last:border-r-0">
              <span className="block text-4xl font-serif mb-2">{property.status || "Active"}</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Current Status</span>
            </div>
            <div className="text-center border-r border-gray-300 last:border-r-0">
              <span className="block text-4xl font-serif mb-2">{property.yearBuilt || "N/A"}</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Year Built</span>
            </div>
            {property.squareFeet && (
              <div className="text-center border-r border-gray-300 last:border-r-0">
                <span className="block text-4xl font-serif mb-2">
                  ${Math.round(property.price / property.squareFeet)}
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-500">Price / SqFt</span>
              </div>
            )}
            <div className="text-center">
              <span className="block text-4xl font-serif mb-2">
                {property.neighborhood}{property.borough && `, ${property.borough}`}
              </span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Location</span>
            </div>
          </div>
        </section>
      )}

      {/* Video Tour Section */}
      {property.videoUrl && (
        <section className="w-full h-[80vh] relative group overflow-hidden">
          <iframe
            className="w-full h-full object-cover pointer-events-none group-hover:pointer-events-auto transition-opacity duration-700 opacity-90 group-hover:opacity-100"
            src={`${property.videoUrl}?autoplay=0&controls=1`}
            title="Video Tour"
            allowFullScreen
          ></iframe>
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
            <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center border border-white/40 text-white">
              <Play size={32} fill="currentColor" />
            </div>
          </div>
        </section>
      )}

      {/* 3D Tour Section */}
      {property.matterportUrl && (
        <section className="py-32 px-6 bg-white">
          <div className="max-w-[1400px] mx-auto">
            <div className="mb-12 text-center">
              <h3 className="text-3xl font-serif mb-4">Virtual Walkthrough</h3>
              <div className="w-20 h-[1px] bg-gray-300 mx-auto"></div>
            </div>
            <div className="w-full h-[80vh] bg-gray-100">
              <iframe
                className="w-full h-full"
                src={property.matterportUrl}
                title="3D Tour"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Financial Details & Amenities */}
      <section className="py-32 px-6 bg-[#F5F0EB]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <h3 className="text-5xl font-serif leading-tight">
                Property
                <br />
                Highlights
              </h3>
            </div>

            <div className="lg:col-span-3">
              {/* Amenities */}
              {amenities.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
                  {amenities.slice(0, 3).map((amenity: string, i: number) => (
                    <div key={i} className="border-t border-black pt-6">
                      <h4 className="text-xl font-serif mb-4">{amenity}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Enjoy premium features designed for modern living.
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Financial Details - Conditional by Property Type */}
              {(property.maintenance || property.commonCharges || property.taxAnnualAmount) && (
                <div className="pt-12 border-t border-black">
                  <h4 className="text-2xl font-serif mb-8 flex items-center gap-2">
                    <Wallet className="text-gray-400" size={24} /> Monthly Financials
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Co-op: Show Maintenance */}
                    {property.propertyType?.toLowerCase().includes("co-op") && property.maintenance && (
                      <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                        <span className="text-gray-600 uppercase tracking-widest text-xs">
                          Monthly Maintenance
                        </span>
                        <span className="font-serif text-2xl">${property.maintenance.toLocaleString()}</span>
                      </div>
                    )}

                    {/* Condo: Show Common Charges & HOA */}
                    {property.propertyType?.toLowerCase().includes("condo") && (
                      <>
                        {property.commonCharges && (
                          <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                            <span className="text-gray-600 uppercase tracking-widest text-xs">
                              Common Charges
                            </span>
                            <span className="font-serif text-2xl">
                              ${property.commonCharges.toLocaleString()}
                            </span>
                          </div>
                        )}
                      </>
                    )}

                    {/* Property Tax (for Sales only) */}
                    {property.listingType === "Sale" && property.taxAnnualAmount && (
                      <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                        <span className="text-gray-600 uppercase tracking-widest text-xs">
                          Monthly Taxes
                        </span>
                        <span className="font-serif text-2xl">
                          ${Math.round(property.taxAnnualAmount / 12).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Location Map & Transit */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] bg-white">
        <div className="relative h-[50vh] lg:h-auto">
          <MapView
            initialCenter={{
              lat: parseFloat(property.latitude || "40.7128"),
              lng: parseFloat(property.longitude || "-74.0060"),
            }}
            initialZoom={15}
            onMapReady={(map: any) => {
              // Add property marker
              new google.maps.Marker({
                position: {
                  lat: parseFloat(property.latitude || "40.7128"),
                  lng: parseFloat(property.longitude || "-74.0060"),
                },
                map,
                title: property.address,
                icon: {
                  path: google.maps.SymbolPath.CIRCLE,
                  scale: 10,
                  fillColor: "#DC2626",
                  fillOpacity: 1,
                  strokeColor: "#fff",
                  strokeWeight: 2,
                },
              });

              // Add transit station markers
              transitStations.forEach((station: any) => {
                if (station.lat && station.lng) {
                  new google.maps.Marker({
                    position: { lat: station.lat, lng: station.lng },
                    map,
                    title: station.name,
                    icon: {
                      path: google.maps.SymbolPath.CIRCLE,
                      scale: 6,
                      fillColor: "#2563EB",
                      fillOpacity: 1,
                      strokeColor: "#fff",
                      strokeWeight: 1,
                    },
                  });
                }
              });
            }}
          />
        </div>

        <div className="p-12 lg:p-24 flex flex-col bg-[#F5F0EB] overflow-y-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">
            Location Details
          </span>

          {/* Transit Section */}
          {transitStations.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-serif mb-6 flex items-center gap-2">
                <Train className="text-gray-800" /> Transportation
              </h3>
              <div className="space-y-4">
                {transitStations.map((t: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between border-b border-gray-300 pb-3 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1 flex-wrap">
                        {t.lines?.map((line: string) => (
                          <span
                            key={line}
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm ${getSubwayStyle(
                              line
                            )}`}
                          >
                            {line}
                          </span>
                        ))}
                      </div>
                      <span className="font-bold text-sm">{t.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{t.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Agent Contact Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
            className="w-full h-full object-cover"
            alt="Exterior"
          />
        </div>

        <div className="relative z-10 container mx-auto px-6 flex justify-end">
          <div className="bg-white p-12 lg:p-20 max-w-xl shadow-2xl">
            <h2 className="text-5xl font-serif mb-8 leading-tight">
              Interested in<br />this property?
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Contact me about <strong>{property.address}</strong>
            </p>

            {/* Contact Form */}
            {submitSuccess && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800">
                Thank you! Your inquiry has been sent successfully.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:border-[#B40101] focus:outline-none transition-colors"
                required
                disabled={isSubmitting}
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:border-[#B40101] focus:outline-none transition-colors"
                required
                disabled={isSubmitting}
              />
              <input
                type="tel"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:border-[#B40101] focus:outline-none transition-colors"
                disabled={isSubmitting}
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:border-[#B40101] focus:outline-none transition-colors resize-none"
                required
                disabled={isSubmitting}
              ></textarea>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#B40101] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#8B0000] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>

            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-4 mb-2">
                <img
                  src={APP_LOGO}
                  className="w-12 h-12 rounded-full object-cover"
                  alt="Milton Coste"
                />
                <div>
                  <p className="font-serif text-lg">Milton Coste</p>
                  <p className="text-xs uppercase tracking-widest text-gray-500">
                    Licensed Real Estate Associate Broker
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-sm text-gray-600">
                  <a href="tel:9174167433" className="hover:text-[#B40101] transition-colors">
                    (917) 416-7433
                  </a>
                </p>
                <p className="text-sm text-gray-600">
                  <a href="mailto:mcoste@kwnyc.com" className="hover:text-[#B40101] transition-colors">
                    mcoste@kwnyc.com
                  </a>
                </p>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-4">
                  Keller Williams NYC • New York, NY
                </p>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex gap-4">
                <a
                  href="https://www.instagram.com/miltoncoste"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#B40101] transition-colors text-xs uppercase tracking-widest"
                >
                  Instagram
                </a>
                <a
                  href="https://www.tiktok.com/@miltoncoste"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#B40101] transition-colors text-xs uppercase tracking-widest"
                >
                  TikTok
                </a>
                <a
                  href="https://www.linkedin.com/in/miltoncoste"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#B40101] transition-colors text-xs uppercase tracking-widest"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.facebook.com/miltoncoste"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#B40101] transition-colors text-xs uppercase tracking-widest"
                >
                  Facebook
                </a>
                <a
                  href="https://www.youtube.com/@miltoncoste"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#B40101] transition-colors text-xs uppercase tracking-widest"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
