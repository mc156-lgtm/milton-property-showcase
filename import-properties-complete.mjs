import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'fs';
import { parse } from 'csv-parse';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.js';
import https from 'https';
import http from 'http';
import { URL } from 'url';

// Database connection
const db = drizzle(process.env.DATABASE_URL);

// Helper: Download image from URL
async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    protocol.get(url, (response) => {
      if (response.statusCode === 200) {
        const chunks = [];
        response.on('data', (chunk) => chunks.push(chunk));
        response.on('end', () => {
          const buffer = Buffer.concat(chunks);
          writeFileSync(filepath, buffer);
          console.log(`✅ Downloaded: ${filepath}`);
          resolve(filepath);
        });
      } else {
        console.log(`❌ Failed to download (${response.statusCode}): ${url}`);
        resolve(null);
      }
    }).on('error', (err) => {
      console.log(`❌ Error downloading ${url}:`, err.message);
      resolve(null);
    });
  });
}

// Helper: Sanitize address for filename
function sanitizeFilename(address) {
  return address
    .replace(/[^a-zA-Z0-9\s]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .substring(0, 100);
}

// Helper: Generate slug from address
function generateSlug(address) {
  return address
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 200);
}

// Helper: Safe JSON parse
function safeJSONParse(value, defaultValue = null) {
  if (!value || value === 'null' || value === 'undefined') return defaultValue;
  try {
    return JSON.parse(value);
  } catch {
    return defaultValue;
  }
}

// Helper: Get CSV value safely
function getVal(row, key) {
  const val = row[key];
  return (val === '' || val === 'null' || val === 'undefined' || val === null) ? null : val;
}

console.log('🚀 Starting comprehensive property import...\n');

const records = [];
const parser = createReadStream('/home/ubuntu/upload/dataset_apify-streeteasy-1cheerio-milton_2025-04-18_22-01-52-5552.csv')
  .pipe(parse({
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }));

for await (const row of parser) {
  // Extract core fields
  const address = getVal(row, 'listing/address/fullAddress');
  if (!address) continue;

  const buildingAddress = getVal(row, 'listing/address/streetAddress');
  const unit = getVal(row, 'listing/address/unit');
  const neighborhood = getVal(row, 'listing/address/neighborhood/name');
  const borough = getVal(row, 'listing/address/borough');
  const zipcode = getVal(row, 'listing/address/zip');
  
  // Location
  const latitude = getVal(row, 'listing/location/lat');
  const longitude = getVal(row, 'listing/location/lng');
  
  // Pricing & specs
  const price = parseInt(getVal(row, 'listing/price') || '0');
  const bedrooms = getVal(row, 'listing/propertyDetails/bedroomCount');
  const fullBaths = getVal(row, 'listing/propertyDetails/fullBathroomCount') || '0';
  const halfBaths = getVal(row, 'listing/propertyDetails/halfBathroomCount') || '0';
  const bathrooms = parseFloat(fullBaths) + parseFloat(halfBaths) * 0.5;
  const squareFeet = parseInt(getVal(row, 'listing/propertyDetails/squareFeet') || '0') || null;
  const roomCount = getVal(row, 'listing/propertyDetails/roomCount');
  
  // Metadata
  const yearBuilt = parseInt(getVal(row, 'listing/propertyDetails/yearBuilt') || '0') || null;
  const daysOnMarket = parseInt(getVal(row, 'listing/daysOnMarket') || '0') || null;
  
  // Media
  const videoUrl = getVal(row, 'listing/videoUrl');
  const matterportUrl = getVal(row, 'listing/matterportUrl');
  const hasVirtualTour = matterportUrl ? 1 : 0;
  
  // Description
  const description = getVal(row, 'listing/description');
  
  // Images - extract from photo keys
  const images = [];
  for (let i = 0; i < 20; i++) {
    const photoKey = getVal(row, `listing/photos/${i}/key`);
    if (photoKey) {
      images.push(`https://photos.zillowstatic.com/fp/${photoKey}-full.webp`);
    }
  }
  
  // Amenities
  const buildingAmenities = [];
  const unitAmenities = [];
  
  // Extract amenities from CSV
  const amenityKeys = Object.keys(row).filter(k => k.includes('amenities'));
  amenityKeys.forEach(key => {
    const val = getVal(row, key);
    if (val && val !== 'false') {
      const amenityName = key.split('/').pop().toUpperCase().replace(/_/g, ' ');
      if (key.includes('building')) {
        buildingAmenities.push(amenityName);
      } else {
        unitAmenities.push(amenityName);
      }
    }
  });
  
  // Transit stations - extract from CSV
  const transitStations = [];
  for (let i = 0; i < 5; i++) {
    const stationName = getVal(row, `listing/nearbyTransit/${i}/name`);
    const distance = parseFloat(getVal(row, `listing/nearbyTransit/${i}/distance`) || '0');
    const routes = [];
    for (let j = 0; j < 5; j++) {
      const route = getVal(row, `listing/nearbyTransit/${i}/routes/${j}`);
      if (route) routes.push(route);
    }
    if (stationName) {
      transitStations.push({ name: stationName, distance, routes });
    }
  }
  
  records.push({
    address,
    buildingAddress,
    unit,
    neighborhood,
    borough,
    zipcode,
    latitude,
    longitude,
    price,
    bedrooms: bedrooms ? String(bedrooms) : null,
    bathrooms: bathrooms > 0 ? String(bathrooms) : null,
    squareFeet,
    roomCount,
    yearBuilt,
    daysOnMarket,
    images: JSON.stringify(images),
    videoUrl,
    matterportUrl,
    hasVirtualTour,
    description,
    buildingAmenities: JSON.stringify(buildingAmenities),
    unitAmenities: JSON.stringify(unitAmenities),
    transitStations: JSON.stringify(transitStations),
    slug: generateSlug(address),
    rented: 1,
    status: 'rented',
    active: 1,
    featured: 0,
  });
}

console.log(`✅ Parsed ${records.length} properties from CSV\n`);

// Clear existing properties
console.log('🗑️  Clearing existing properties...');
await db.delete(properties);
console.log('✅ Cleared\n');

// Insert new properties
console.log('💾 Inserting properties into database...');
for (const record of records) {
  await db.insert(properties).values(record);
}
console.log(`✅ Inserted ${records.length} properties\n`);

// Download missing images
console.log('📥 Downloading missing images...\n');
const imageDir = '/home/ubuntu/property-showcase/client/public/images/properties';
if (!existsSync(imageDir)) {
  mkdirSync(imageDir, { recursive: true });
}

let downloadCount = 0;
for (const record of records.slice(0, 50)) { // Download first 50 properties' images
  const images = JSON.parse(record.images);
  const safeAddress = sanitizeFilename(record.address);
  
  for (let i = 0; i < Math.min(images.length, 5); i++) {
    const imageUrl = images[i];
    const ext = imageUrl.includes('.webp') ? 'webp' : 'jpg';
    const localPath = `${imageDir}/${safeAddress}_${i}.${ext}`;
    
    if (!existsSync(localPath)) {
      await downloadImage(imageUrl, localPath);
      downloadCount++;
      
      // Rate limit: wait 500ms between downloads
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
}

console.log(`\n✅ Downloaded ${downloadCount} new images`);
console.log(`\n🎉 Import complete! ${records.length} properties imported with full field mapping.`);

process.exit(0);
