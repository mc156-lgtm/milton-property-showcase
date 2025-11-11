import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from '../drizzle/schema';
import { eq, like } from 'drizzle-orm';

const db = drizzle(process.env.DATABASE_URL!);

interface CSVRow {
  [key: string]: string;
}

function normalizeAddress(addr: string): string {
  return addr
    .toLowerCase()
    .replace(/[#,.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function importCompleteData() {
  console.log('Reading dataset.csv...');
  const csvContent = readFileSync('/home/ubuntu/upload/dataset.csv', 'utf-8');
  
  console.log('Parsing CSV...');
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }) as CSVRow[];

  console.log(`Found ${records.length} records in CSV`);

  // Get all existing properties from database
  const existingProperties = await db.select().from(properties);
  console.log(`Found ${existingProperties.length} properties in database`);

  let updated = 0;
  let skipped = 0;

  for (const record of records) {
    try {
      // Extract address components from CSV
      const street = record['building/address/street'] || '';
      const unit = record['listing/propertyDetails/address/unit'] || 
                   record['contactBoxInitialData/initialPageFlow/page/elements/0/config/primary/actionData/context/listing/propertyDetails/address/unit'] || '';
      
      if (!street) {
        skipped++;
        continue;
      }

      // Build full address
      const fullAddress = unit ? `${street}, #${unit}` : street;
      const normalizedCSVAddress = normalizeAddress(fullAddress);

      // Find matching property in database
      const matchingProperty = existingProperties.find(p => {
        const normalizedDBAddress = normalizeAddress(p.address);
        const streetMatch = normalizedDBAddress.includes(normalizeAddress(street));
        const unitMatch = !unit || normalizedDBAddress.includes(normalizeAddress(unit));
        return streetMatch && unitMatch;
      });

      if (!matchingProperty) {
        skipped++;
        continue;
      }

      // Extract all data from CSV
      const price = parseInt(record['listing/pricing/price'] || '0');
      const neighborhood = record['listing/neighborhood'] || '';
      const borough = record['listing/borough'] || '';
      const bedrooms = record['listing/bedrooms'] || '';
      const bathrooms = record['listing/bathrooms'] || '';
      const squareFeet = parseInt(record['listing/squareFeet'] || '0') || null;
      const description = record['listing/description'] || '';
      const latitude = record['ICBM']?.split(';')[0]?.trim() || '';
      const longitude = record['ICBM']?.split(';')[1]?.trim() || '';
      const zipcode = record['building/address/zipCode'] || '';

      // Extract transit stations
      const transitStations = [];
      for (let i = 0; i < 10; i++) {
        const stationName = record[`listing/transitStations/${i}/name`];
        const stationDistance = record[`listing/transitStations/${i}/distance`];
        const stationLat = record[`listing/transitStations/${i}/latitude`];
        const stationLng = record[`listing/transitStations/${i}/longitude`];
        
        if (stationName) {
          transitStations.push({
            name: stationName,
            distance: stationDistance || '',
            latitude: stationLat || '',
            longitude: stationLng || '',
            routes: [],  // Routes would need separate extraction
          });
        }
      }

      // Extract amenities
      const amenities = [];
      for (let i = 0; i < 30; i++) {
        const amenity = record[`listing/amenities/${i}`];
        if (amenity && amenity.trim()) amenities.push(amenity.trim());
      }

      // Extract features  
      const features = [];
      for (let i = 0; i < 30; i++) {
        const feature = record[`listing/features/${i}`];
        if (feature && feature.trim()) features.push(feature.trim());
      }

      // Build update object - only update fields that have data
      const updateData: any = {};
      
      if (price > 0) updateData.price = price;
      if (neighborhood) updateData.neighborhood = neighborhood;
      if (borough) updateData.borough = borough;
      if (bedrooms) updateData.bedrooms = bedrooms;
      if (bathrooms) updateData.bathrooms = bathrooms;
      if (squareFeet) updateData.squareFeet = squareFeet;
      if (description) updateData.description = description;
      if (latitude) updateData.latitude = latitude;
      if (longitude) updateData.longitude = longitude;
      if (zipcode) updateData.zipcode = zipcode;
      if (transitStations.length > 0) updateData.transitStations = JSON.stringify(transitStations);
      if (amenities.length > 0) updateData.amenities = JSON.stringify(amenities);
      if (features.length > 0) updateData.features = JSON.stringify(features);

      // Update property in database
      if (Object.keys(updateData).length > 0) {
        await db.update(properties)
          .set(updateData)
          .where(eq(properties.id, matchingProperty.id));
        
        updated++;
        if (updated <= 10) {
          console.log(`✓ Updated: ${matchingProperty.address}`);
          console.log(`  Price: $${price}, Neighborhood: ${neighborhood}, Transit: ${transitStations.length} stations`);
        }
      }

    } catch (error) {
      console.error(`Error processing record:`, error);
      skipped++;
    }
  }

  console.log(`\n✅ Import complete!`);
  console.log(`   Updated: ${updated} properties`);
  console.log(`   Skipped: ${skipped} records`);
}

importCompleteData()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Import failed:', error);
    process.exit(1);
  });
