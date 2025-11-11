import { drizzle } from "drizzle-orm/mysql2";
import { neighborhoods } from "../drizzle/schema";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = drizzle(process.env.DATABASE_URL!);

interface NeighborhoodData {
  name: string;
  slug: string;
  borough: string;
  overview: string;
  lifestyle: string;
  marketSnapshot2025: {
    medianSalePrice: string;
    medianRent: string;
    pricePerSqFt: string;
    yoyGrowth: string;
    marketPosition: string;
  };
  snapshot: {
    communityDistrict: string;
    adjacentNeighborhoods: string[];
    subAreas: string[];
    transitLines: {
      subway: string[];
      ferry: string[];
      bus: string[];
    };
    parks: string[];
  };
  transportation: {
    walkScore: number;
    bikeability: string;
  };
  seo: {
    title: string;
    metaDescription: string;
  };
}

async function importNeighborhoods() {
  const filePath = "/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json";
  const data: NeighborhoodData[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  
  console.log(`Found ${data.length} neighborhoods to import`);
  
  let imported = 0;
  let skipped = 0;
  
  for (const nbh of data) {
    try {
      // Prepare description combining overview and lifestyle
      const description = `${nbh.overview}\n\n${nbh.lifestyle}`;
      
      // Prepare features JSON
      const features = {
        communityDistrict: nbh.snapshot.communityDistrict,
        adjacentNeighborhoods: nbh.snapshot.adjacentNeighborhoods,
        subAreas: nbh.snapshot.subAreas,
        transitLines: nbh.snapshot.transitLines,
        parks: nbh.snapshot.parks,
        walkScore: nbh.transportation.walkScore,
        bikeability: nbh.transportation.bikeability,
      };
      
      await db.insert(neighborhoods).values({
        name: nbh.name,
        slug: nbh.slug,
        borough: nbh.borough,
        description: description,
        medianRent: nbh.marketSnapshot2025.medianRent,
        medianSalePrice: nbh.marketSnapshot2025.medianSalePrice,
        pricePerSqFt: nbh.marketSnapshot2025.pricePerSqFt,
        yoyGrowth: nbh.marketSnapshot2025.yoyGrowth,
        features: JSON.stringify(features),
        seoTitle: nbh.seo.title,
        seoDescription: nbh.seo.metaDescription,
      });
      
      imported++;
      
      if (imported % 10 === 0) {
        console.log(`Imported ${imported} neighborhoods...`);
      }
    } catch (error: any) {
      if (error.message?.includes('Duplicate entry')) {
        skipped++;
      } else {
        console.error(`Error importing ${nbh.name}:`, error.message);
      }
    }
  }
  
  console.log(`\nImport complete!`);
  console.log(`Total: ${data.length}`);
  console.log(`Imported: ${imported}`);
  console.log(`Skipped (duplicates): ${skipped}`);
}

importNeighborhoods().catch(console.error);
