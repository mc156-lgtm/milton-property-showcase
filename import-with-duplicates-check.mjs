import { createReadStream, existsSync, readdirSync, copyFileSync, mkdirSync } from 'fs';
import { parse } from 'csv-parse';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.js';
import { eq, or, and } from 'drizzle-orm';

// Database connection
const db = drizzle(process.env.DATABASE_URL);

// Configuration
const CSV_PATH = '/home/ubuntu/upload/properties-import.csv';
const IMAGES_SOURCE_DIR = '/home/ubuntu/upload/property-images';
const IMAGES_DEST_DIR = './client/public/images/properties';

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
function safeJSONParse(value, defaultValue = []) {
  if (!value || value === 'null' || value === 'undefined' || value === '') return defaultValue;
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

console.log('🚀 Starting property import with duplicate detection...\n');

// Step 1: Load existing properties from database
console.log('📊 Loading existing properties from database...');
const existingProperties = await db.select({
  id: properties.id,
  address: properties.address,
  streetAddress: properties.streetAddress,
  unit: properties.unit,
  slug: properties.slug
}).from(properties);

console.log(`✅ Found ${existingProperties.length} existing properties\n`);

// Create lookup maps for duplicate detection
const addressMap = new Map();
const buildingUnitMap = new Map();

existingProperties.forEach(prop => {
  // Map by full address
  if (prop.address) {
    addressMap.set(prop.address.toLowerCase().trim(), prop);
  }
  
  // Map by building + unit combination
  if (prop.streetAddress && prop.unit) {
    const key = `${prop.streetAddress.toLowerCase().trim()}|${prop.unit.toLowerCase().trim()}`;
    buildingUnitMap.set(key, prop);
  }
});

// Step 2: Parse CSV file
console.log('📄 Parsing CSV file...');
const newRecords = [];
const duplicates = [];

const parser = createReadStream(CSV_PATH)
  .pipe(parse({
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }));

for await (const row of parser) {
  const listingId = getVal(row, 'listing_id');
  const address = getVal(row, 'address');
  
  if (!address) {
    console.log(`⚠️  Skipping row - missing address`);
    continue;
  }
  
  // Check for duplicates
  const addressKey = address.toLowerCase().trim();
  const streetAddress = getVal(row, 'street_address');
  const unit = getVal(row, 'unit');
  const buildingUnitKey = streetAddress && unit 
    ? `${streetAddress.toLowerCase().trim()}|${unit.toLowerCase().trim()}`
    : null;
  
  let isDuplicate = false;
  let duplicateReason = '';
  let existingProp = null;
  
  // Check address match
  if (addressMap.has(addressKey)) {
    isDuplicate = true;
    duplicateReason = 'Exact address match';
    existingProp = addressMap.get(addressKey);
  }
  // Check building + unit match
  else if (buildingUnitKey && buildingUnitMap.has(buildingUnitKey)) {
    isDuplicate = true;
    duplicateReason = 'Building + unit match';
    existingProp = buildingUnitMap.get(buildingUnitKey);
  }
  
  if (isDuplicate) {
    duplicates.push({
      address,
      listingId,
      reason: duplicateReason,
      existingId: existingProp.id,
      existingAddress: existingProp.address
    });
    continue;
  }
  
  // Parse property data
  const price = parseInt(getVal(row, 'price') || '0');
  const bedrooms = getVal(row, 'bedrooms');
  const bathrooms = getVal(row, 'bathrooms');
  const squareFeet = parseInt(getVal(row, 'square_feet') || '0') || null;
  const rooms = getVal(row, 'rooms');
  const yearBuilt = parseInt(getVal(row, 'year_built') || '0') || null;
  const daysOnMarket = parseInt(getVal(row, 'days_on_market') || '0') || null;
  
  const status = getVal(row, 'status') || 'available';
  const listingType = getVal(row, 'listing_type') || 'rental';
  const propertyType = getVal(row, 'property_type') || 'apartment';
  
  const neighborhood = getVal(row, 'neighborhood');
  const borough = getVal(row, 'borough');
  const zipCode = getVal(row, 'zip_code');
  
  const latitude = getVal(row, 'latitude');
  const longitude = getVal(row, 'longitude');
  
  const description = getVal(row, 'description');
  const videoUrl = getVal(row, 'video_url');
  const featured = parseInt(getVal(row, 'featured') || '0');
  const noFee = parseInt(getVal(row, 'no_fee') || '0');
  
  // Parse JSON fields
  const amenities = safeJSONParse(getVal(row, 'amenities'), []);
  const nearbyTransit = safeJSONParse(getVal(row, 'nearby_transit'), []);
  
  newRecords.push({
    listingId,
    address,
    streetAddress,
    unit,
    neighborhood,
    borough,
    zipCode,
    latitude,
    longitude,
    price,
    bedrooms,
    bathrooms,
    squareFeet,
    rooms,
    status,
    listingType,
    propertyType,
    featured,
    noFee,
    description,
    amenities: JSON.stringify(amenities),
    nearbyTransit: JSON.stringify(nearbyTransit),
    videoUrl,
    yearBuilt,
    daysOnMarket,
    slug: generateSlug(address),
    images: [], // Will be populated during image processing
  });
}

console.log(`✅ Parsed ${newRecords.length + duplicates.length} total records from CSV`);
console.log(`   📗 ${newRecords.length} new properties (no duplicates)`);
console.log(`   📕 ${duplicates.length} duplicate properties (will be skipped)\n`);

// Step 3: Display duplicate report
if (duplicates.length > 0) {
  console.log('⚠️  DUPLICATE PROPERTIES DETECTED:\n');
  console.log('The following properties already exist in the database and will be SKIPPED:\n');
  
  duplicates.forEach((dup, index) => {
    console.log(`${index + 1}. ${dup.address}`);
    console.log(`   Listing ID: ${dup.listingId}`);
    console.log(`   Reason: ${dup.reason}`);
    console.log(`   Existing DB ID: ${dup.existingId}`);
    console.log(`   Existing Address: ${dup.existingAddress}`);
    console.log('');
  });
  
  console.log('💡 To update existing properties instead of skipping, modify the script logic.\n');
}

// Step 4: Process images for new properties
console.log('🖼️  Processing images...\n');

if (!existsSync(IMAGES_DEST_DIR)) {
  mkdirSync(IMAGES_DEST_DIR, { recursive: true });
}

let imageCount = 0;

for (const record of newRecords) {
  const listingId = record.listingId;
  const sourceFolderPath = `${IMAGES_SOURCE_DIR}/${listingId}`;
  
  if (!existsSync(sourceFolderPath)) {
    console.log(`⚠️  No image folder found for listing ${listingId} (${record.address})`);
    continue;
  }
  
  // Get all image files from folder
  const imageFiles = readdirSync(sourceFolderPath).filter(file => {
    const ext = file.toLowerCase().split('.').pop();
    return ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
  });
  
  if (imageFiles.length === 0) {
    console.log(`⚠️  No images found in folder for listing ${listingId}`);
    continue;
  }
  
  // Process and copy images
  const imagePaths = [];
  const sanitizedAddress = sanitizeFilename(record.address);
  
  imageFiles.slice(0, 20).forEach((file, index) => {
    const ext = file.toLowerCase().split('.').pop();
    const destFilename = `${sanitizedAddress}_${index}.${ext}`;
    const destPath = `${IMAGES_DEST_DIR}/${destFilename}`;
    const webPath = `/images/properties/${destFilename}`;
    
    try {
      copyFileSync(`${sourceFolderPath}/${file}`, destPath);
      imagePaths.push(webPath);
      imageCount++;
    } catch (error) {
      console.log(`❌ Error copying image: ${file} - ${error.message}`);
    }
  });
  
  record.images = JSON.stringify(imagePaths);
  record.mainImage = imagePaths.length > 0 ? imagePaths[0] : null;
  
  console.log(`✅ Processed ${imagePaths.length} images for ${record.address}`);
}

console.log(`\n✅ Processed ${imageCount} total images\n`);

// Step 5: Insert new properties into database
if (newRecords.length === 0) {
  console.log('⚠️  No new properties to import (all were duplicates)');
  process.exit(0);
}

console.log(`💾 Inserting ${newRecords.length} new properties into database...\n`);

let insertCount = 0;
for (const record of newRecords) {
  try {
    await db.insert(properties).values({
      slug: record.slug,
      address: record.address,
      streetAddress: record.streetAddress,
      unit: record.unit,
      neighborhood: record.neighborhood,
      borough: record.borough,
      zipCode: record.zipCode,
      latitude: record.latitude,
      longitude: record.longitude,
      price: record.price,
      bedrooms: record.bedrooms,
      bathrooms: record.bathrooms,
      squareFeet: record.squareFeet,
      rooms: record.rooms,
      status: record.status,
      listingType: record.listingType,
      propertyType: record.propertyType,
      featured: record.featured,
      noFee: record.noFee,
      description: record.description,
      amenities: record.amenities,
      nearbyTransit: record.nearbyTransit,
      images: record.images,
      mainImage: record.mainImage,
      videoUrl: record.videoUrl,
      yearBuilt: record.yearBuilt,
      daysOnMarket: record.daysOnMarket,
    });
    insertCount++;
    
    if (insertCount % 10 === 0) {
      console.log(`   Inserted ${insertCount}/${newRecords.length} properties...`);
    }
  } catch (error) {
    console.log(`❌ Error inserting ${record.address}: ${error.message}`);
  }
}

console.log(`\n✅ Successfully inserted ${insertCount} properties\n`);

// Step 6: Summary report
console.log('═══════════════════════════════════════════════════════');
console.log('                   IMPORT SUMMARY                      ');
console.log('═══════════════════════════════════════════════════════');
console.log(`Total records in CSV:        ${newRecords.length + duplicates.length}`);
console.log(`New properties imported:     ${insertCount}`);
console.log(`Duplicates skipped:          ${duplicates.length}`);
console.log(`Images processed:            ${imageCount}`);
console.log('═══════════════════════════════════════════════════════\n');

console.log('🎉 Import complete!\n');

process.exit(0);
