import { drizzle } from "drizzle-orm/mysql2";
import { blogPosts } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

function slugify(text: string): string {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

const posts = [
  {
    title: "NYC Rental Market Trends 2025: What Renters Need to Know",
    excerpt: "The NYC rental market continues to evolve. Here's what you need to know about current trends, pricing, and availability in 2025.",
    content: `# NYC Rental Market Trends 2025

The New York City rental market in 2025 continues to show strong demand across all five boroughs. With the FARE Act now in effect, renters are seeing changes in how broker fees are handled, making it more important than ever to work with an experienced agent who understands the new landscape.

## Key Trends

**Manhattan**: Median rents have stabilized after the post-pandemic surge, with studios averaging $3,200 and one-bedrooms around $4,500. The Upper West Side and Upper East Side remain popular for families seeking excellent schools and parks.

**Brooklyn**: Neighborhoods like Park Slope, Brooklyn Heights, and DUMBO continue to command premium prices, while areas like Bedford-Stuyvesant and Crown Heights offer more affordable options with excellent transit access.

**Queens**: Astoria and Long Island City remain hotspots for young professionals, offering a balance of affordability and Manhattan proximity. Forest Hills and Rego Park attract families with their quiet streets and good schools.

## What This Means for Renters

With inventory remaining tight, it's crucial to be prepared when you find the right apartment. Have your documents ready, including recent pay stubs, tax returns, and references. Many landlords now require 40x the monthly rent in annual income, though guarantors can help bridge the gap.

Contact us today to start your apartment search with an experienced agent who knows the market inside and out.`,
    category: "Market Insights",
    tags: ["rental market", "NYC", "trends", "2025"],
    published: true
  },
  {
    title: "Washington Heights Neighborhood Guide: Hidden Gem of Upper Manhattan",
    excerpt: "Discover why Washington Heights is becoming one of NYC's most sought-after neighborhoods for renters and buyers alike.",
    content: `# Washington Heights: Upper Manhattan's Hidden Gem

Washington Heights, stretching from 155th Street to Dyckman Street in Upper Manhattan, has emerged as one of New York City's most vibrant and affordable neighborhoods. With stunning parks, excellent transit access, and a rich cultural heritage, it's no wonder more New Yorkers are calling this area home.

## Why Choose Washington Heights?

**Affordability**: Compared to other Manhattan neighborhoods, Washington Heights offers significantly more space for your money. One-bedroom apartments average $2,400-$2,800, while two-bedrooms range from $3,000-$3,800.

**Transit Access**: The A and 1 trains provide express service to Midtown in under 30 minutes. The neighborhood is also served by multiple bus lines and is close to the George Washington Bridge.

**Parks and Recreation**: Fort Tryon Park and The Cloisters offer world-class art and stunning Hudson River views. Inwood Hill Park provides hiking trails and waterfront access.

## The Neighborhood Vibe

Washington Heights has a strong sense of community, with local businesses, authentic Dominican restaurants, and cultural institutions like the United Palace theater. The area has seen significant investment in recent years, with new cafes, boutiques, and restaurants opening alongside longtime favorites.

## Schools and Families

The neighborhood offers several well-regarded public schools and is home to many families. The quiet, tree-lined residential streets provide a suburban feel while maintaining easy access to Manhattan's cultural attractions.

Ready to explore Washington Heights? Contact us for a personalized tour of available apartments in this dynamic neighborhood.`,
    category: "Neighborhood Guides",
    tags: ["Washington Heights", "neighborhood guide", "Manhattan", "affordability"],
    published: true
  },
  {
    title: "First-Time Renter's Guide: Everything You Need to Know About Renting in NYC",
    excerpt: "Moving to NYC? Here's your complete guide to navigating the rental process, from apartment hunting to signing your lease.",
    content: `# First-Time Renter's Guide to NYC

Renting your first apartment in New York City can feel overwhelming, but with the right preparation and guidance, the process becomes much more manageable. Here's everything you need to know.

## Before You Start Looking

**Budget Wisely**: The general rule is that your annual income should be 40 times the monthly rent. For a $3,000/month apartment, you'll need to earn $120,000 annually. If you don't meet this requirement, a guarantor (typically earning 80-100x the rent) can help.

**Gather Your Documents**: You'll need recent pay stubs, tax returns, bank statements, photo ID, and references. Having these ready will help you move quickly when you find the right place.

**Understand the Costs**: Beyond the first month's rent and security deposit (maximum one month's rent), budget for moving costs, furniture, and utilities setup.

## The FARE Act and Broker Fees

As of 2024, the FARE Act changed how broker fees work in NYC. In many cases, landlords now pay broker fees for their listings, though this varies by property. Your agent can explain how fees apply to specific apartments.

## The Application Process

1. **View Apartments**: Schedule viewings with your agent
2. **Submit Application**: Complete the application and provide all required documents
3. **Credit and Background Check**: Landlords will review your financial history
4. **Lease Signing**: Review the lease carefully before signing
5. **Move In**: Conduct a walk-through and document any existing issues

## Red Flags to Watch For

- Requests for payment before viewing the apartment
- Prices significantly below market rate
- Landlords who refuse to show proper identification
- Pressure to sign immediately without reviewing the lease

## Fair Housing Rights

It's illegal for landlords to discriminate based on race, color, national origin, religion, sex, familial status, or disability. If you experience discrimination, report it to the NYC Commission on Human Rights.

## Working with an Agent

An experienced rental agent can save you time and stress by:
- Understanding your needs and budget
- Providing access to exclusive listings
- Negotiating on your behalf
- Guiding you through the application process
- Ensuring all paperwork is properly completed

Ready to start your NYC apartment search? Contact us today for personalized assistance from experienced agents who know the market inside and out.`,
    category: "Renter Tips",
    tags: ["first-time renter", "NYC", "rental guide", "FARE Act", "tips"],
    published: true
  }
];

async function importBlogPosts() {
  console.log(`Importing ${posts.length} blog posts...`);
  
  let imported = 0;
  
  for (const post of posts) {
    try {
      const slug = slugify(post.title);
      
      await db.insert(blogPosts).values({
        title: post.title,
        slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: JSON.stringify(post.tags),
        published: post.published ? 1 : 0,
        featuredImage: null,
        seoTitle: post.title,
        seoDescription: post.excerpt,
        author: "Milton Coste",
      });
      
      imported++;
      console.log(`Imported: ${post.title}`);
    } catch (error: any) {
      console.error(`Error importing ${post.title}:`, error.message);
    }
  }
  
  console.log(`\nImport complete: ${imported} blog posts imported`);
  process.exit(0);
}

importBlogPosts().catch(console.error);
