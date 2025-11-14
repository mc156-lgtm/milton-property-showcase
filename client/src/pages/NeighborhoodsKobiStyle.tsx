import { Link } from "wouter";

/**
 * Neighborhoods page matching Kobi Lahav's exact design
 * - "Browse Homes by Area" title
 * - 3-column grid with wider cards
 * - Text overlay: "[Neighborhood] Homes for Sale"
 * - Strong bottom gradient
 * - Whole card clickable
 */

// Featured neighborhoods with real NYC photos
const featuredNeighborhoods = [
  {
    name: "Chelsea",
    slug: "chelsea",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // NYC skyline sunset
  },
  {
    name: "Williamsburg",
    slug: "williamsburg",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop", // Brooklyn Bridge
  },
  {
    name: "Astoria",
    slug: "astoria",
    image: "https://images.unsplash.com/photo-1546436836-07a91091f160?w=800&h=600&fit=crop", // Queens skyline
  },
  {
    name: "Upper East Side",
    slug: "upper-east-side",
    image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&h=600&fit=crop", // Central Park aerial
  },
  {
    name: "Park Slope",
    slug: "park-slope",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // Brooklyn brownstones
  },
  {
    name: "Long Island City",
    slug: "long-island-city",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // LIC waterfront
  },
  {
    name: "Tribeca",
    slug: "tribeca",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // Tribeca streets
  },
  {
    name: "DUMBO",
    slug: "dumbo",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // Manhattan Bridge
  },
  {
    name: "Forest Hills",
    slug: "forest-hills",
    image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&h=600&fit=crop", // Queens residential
  },
];

export default function NeighborhoodsKobiStyle() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `url('/hero-nyc-aerial.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container h-full flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl md:text-6xl font-serif mb-4">Neighborhoods</h1>
          <p className="text-xl">Explore NYC's finest residential areas</p>
        </div>
      </div>

      {/* Browse Homes by Area Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif mb-2">Browse Homes by Area</h2>
            <p className="text-gray-600 text-lg">Neighborhoods</p>
          </div>

          {/* 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredNeighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.slug}
                href={`/neighborhoods/${neighborhood.slug}`}
                className="group relative block overflow-hidden rounded-lg aspect-[4/3] transition-transform duration-300 hover:scale-105"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${neighborhood.image}')`,
                  }}
                />

                {/* Strong Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                {/* Text Content - Bottom Left */}
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="text-2xl md:text-3xl font-serif leading-tight">
                    {neighborhood.name}
                    <br />
                    Homes for Sale
                  </h3>
                </div>

                {/* Hover Brightness Effect */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href="/neighborhoods"
              className="inline-block px-8 py-3 border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-colors duration-300"
            >
              VIEW ALL NEIGHBORHOODS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
