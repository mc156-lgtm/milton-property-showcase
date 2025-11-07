import { drizzle } from "drizzle-orm/mysql2";
import { blogPosts } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const samplePosts = [
  {
    slug: "nyc-rental-market-2025-trends",
    title: "NYC Rental Market 2025: Key Trends and Predictions",
    excerpt: "Explore the latest trends shaping New York City's rental market in 2025, from pricing shifts to neighborhood hotspots.",
    content: `The New York City rental market continues to evolve in 2025, with several key trends emerging that both renters and landlords should be aware of.

**Market Overview**

After the volatility of recent years, the NYC rental market is showing signs of stabilization. While prices remain high, the rate of increase has moderated, particularly in neighborhoods that saw dramatic spikes during the pandemic recovery.

**Neighborhood Shifts**

Washington Heights and Inwood continue to attract renters seeking value without sacrificing access to Manhattan amenities. These neighborhoods offer larger apartments, better prices, and excellent transit connections via the A and 1 trains.

**Amenity Expectations**

Today's renters expect more than just four walls. In-unit laundry, modern kitchens, and outdoor space have become standard expectations rather than luxury features. Buildings without these amenities are seeing longer vacancy periods.

**The Remote Work Factor**

While many companies have returned to office requirements, hybrid work remains common. This continues to drive demand for apartments with dedicated workspace or an extra bedroom that can serve as a home office.

**What This Means for Renters**

For those searching for an apartment in 2025, the key is to act quickly when you find the right place, but also to negotiate. Landlords are more willing to offer concessions like one month free or reduced broker fees to secure quality tenants.

**Looking Ahead**

The NYC rental market will likely remain competitive throughout 2025, but opportunities exist for savvy renters who know where to look and what to prioritize in their search.`,
    category: "Market Updates",
    author: "Milton Coste",
    publishedAt: new Date("2025-01-15"),
  },
  {
    slug: "washington-heights-neighborhood-guide",
    title: "Washington Heights: A Complete Neighborhood Guide",
    excerpt: "Discover why Washington Heights is one of NYC's most vibrant and affordable neighborhoods, perfect for families and young professionals.",
    content: `Washington Heights, located in Upper Manhattan, offers a unique blend of cultural richness, affordability, and convenience that makes it one of NYC's most appealing neighborhoods.

**Location and Transit**

Bounded by 155th Street to the south and the Harlem River to the north, Washington Heights enjoys excellent connectivity. The A, C, and 1 trains provide direct access to Midtown and Downtown Manhattan, with express A train service getting you to Columbus Circle in under 20 minutes.

**Cultural Heritage**

The neighborhood is known for its strong Dominican community, which has shaped its vibrant culture, cuisine, and street life. You'll find authentic Latin American restaurants, bakeries, and markets throughout the area.

**Parks and Recreation**

Fort Tryon Park, home to The Cloisters museum, offers stunning views of the Hudson River and New Jersey Palisades. Highbridge Park provides additional green space for recreation and relaxation.

**Housing Options**

Washington Heights offers some of Manhattan's best value for space. Large pre-war apartments with classic details are common, and you'll find significantly more square footage here than in neighborhoods further south.

**Dining and Nightlife**

The neighborhood's restaurant scene is exceptional, with everything from casual Dominican eateries to upscale dining options. The area around 181st Street and Broadway is particularly lively.

**Who Should Live Here**

Washington Heights is ideal for families seeking space and good schools, young professionals looking for affordability without sacrificing Manhattan access, and anyone who appreciates diverse, authentic neighborhood culture.

**Final Thoughts**

If you're willing to venture north of 155th Street, Washington Heights rewards you with more space, lower rent, and a genuine neighborhood feel that's increasingly rare in Manhattan.`,
    category: "Neighborhood Guides",
    author: "Milton Coste",
    publishedAt: new Date("2025-01-10"),
  },
  {
    slug: "first-time-nyc-renter-guide",
    title: "First-Time NYC Renter's Guide: Everything You Need to Know",
    excerpt: "Moving to NYC for the first time? This comprehensive guide covers everything from apartment hunting to signing your lease.",
    content: `Renting your first apartment in New York City can feel overwhelming, but with the right preparation and knowledge, you can navigate the process successfully.

**Financial Requirements**

Most landlords require annual income of 40 times the monthly rent. If you don't meet this threshold, you'll need a guarantor who earns 80 times the monthly rent. Budget for first month's rent, security deposit (usually one month), and broker fee (if applicable, typically 12-15% of annual rent).

**The Search Process**

Start your search 30-45 days before your desired move-in date. NYC apartments move quickly, so be prepared to act fast when you find the right place. Use multiple listing sources and consider working with a broker who can show you several options.

**Neighborhood Selection**

Consider your priorities: commute time, nightlife, quiet vs. lively, and budget. Don't limit yourself to "trendy" neighborhoods – some of NYC's best values are in areas like Washington Heights, Inwood, and parts of Queens and Brooklyn.

**Viewing Apartments**

Always see apartments in person if possible. Check water pressure, test appliances, look for signs of pests, and ask about heat and utilities. Take photos and notes to remember each place.

**Application Process**

Be prepared with: recent pay stubs, bank statements, tax returns, photo ID, references, and guarantor information if needed. Having these ready can help you secure an apartment quickly.

**Lease Signing**

Read your lease carefully before signing. Understand the renewal terms, subletting policy, and what's included in your rent. Don't be afraid to ask questions or request clarifications.

**Move-In Tips**

Document the apartment's condition with photos before moving in. Set up utilities immediately. Get to know your super and neighbors. Familiarize yourself with trash and recycling rules.

**Common Mistakes to Avoid**

Don't skip the apartment inspection, don't sign a lease without reading it thoroughly, don't forget to budget for broker fees and moving costs, and don't settle for an apartment that doesn't meet your basic needs.

**Final Advice**

Finding your first NYC apartment takes patience and persistence. Trust your instincts, don't rush into a decision out of desperation, and remember that the perfect apartment is out there waiting for you.`,
    category: "Rental Tips",
    author: "Milton Coste",
    publishedAt: new Date("2025-01-05"),
  },
];

async function createSampleBlogs() {
  console.log("Creating sample blog posts...");
  
  let created = 0;
  let skipped = 0;
  
  for (const post of samplePosts) {
    try {
      await db.insert(blogPosts).values(post);
      created++;
      console.log(`✓ Created: ${post.title}`);
    } catch (error: any) {
      if (error.message?.includes('Duplicate entry')) {
        skipped++;
        console.log(`- Skipped (exists): ${post.title}`);
      } else {
        console.error(`✗ Error creating ${post.title}:`, error.message);
      }
    }
  }
  
  console.log(`\nComplete!`);
  console.log(`Created: ${created}`);
  console.log(`Skipped: ${skipped}`);
}

createSampleBlogs().catch(console.error);
