import { createReadStream, existsSync, readdirSync, copyFileSync, mkdirSync, writeFileSync } from 'fs';
import { parse } from 'csv-parse';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.ts';
import { eq, or, and } from 'drizzle-orm';

// Database connection
const db = drizzle(process.env.DATABASE_URL);

// Configuration
const CSV_PATH = '/home/ubuntu/upload/properties_import_enriched_se_fixed2.csv';
const IMAGES_SOURCE_DIR = '/home/ubuntu/upload/scraped_realtymx_images';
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

// Helper: Normalize address for comparison
function normalizeAddress(address) {
  if (!address) return '';
  return address
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[,\.]/g, '');
}

console.log('🚀 Starting property import analysis with strict duplicate detection...\n');

// Step 1: Load existing properties from database
console.log('📊 Loading existing properties from database...');
const existingProperties = await db.select().from(properties);

console.log(`✅ Found ${existingProperties.length} existing properties\n`);

// Create lookup maps for duplicate detection
const addressUnitMap = new Map();
const addressOnlyMap = new Map();

existingProperties.forEach(prop => {
  // Map by building + unit combination (STRICT)
  if (prop.streetAddress && prop.unit) {
    const key = `${normalizeAddress(prop.streetAddress)}|${prop.unit.toLowerCase().trim()}`;
    addressUnitMap.set(key, prop);
  }
  
  // Map by address only (for properties without units)
  if (prop.address) {
    const key = normalizeAddress(prop.address);
    addressOnlyMap.set(key, prop);
  }
});

console.log(`📍 Created ${addressUnitMap.size} address+unit combinations for matching`);
console.log(`📍 Created ${addressOnlyMap.size} address-only entries\n`);

// Step 2: Parse CSV file
console.log('📄 Parsing CSV file...');
const newRecords = [];
const duplicates = [];
const likelyMatches = [];

const parser = createReadStream(CSV_PATH)
  .pipe(parse({
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }));

for await (const row of parser) {
  const listingId = getVal(row, 'listing_id') || getVal(row, 'web_id');
  const address = getVal(row, 'address');
  
  if (!address) {
    console.log(`⚠️  Skipping row - missing address`);
    continue;
  }
  
  const streetAddress = getVal(row, 'street_address');
  const unit = getVal(row, 'unit');
  
  // Use enriched neighborhood if available
  const neighborhood = getVal(row, 'neighborhood_corrected') || getVal(row, 'neighborhood');
  const borough = getVal(row, 'borough');
  const zipCode = getVal(row, 'zip_code');
  
  // Check for STRICT duplicate: address + unit match
  let isDuplicate = false;
  let duplicateReason = '';
  let existingProp = null;
  
  if (streetAddress && unit) {
    const key = `${normalizeAddress(streetAddress)}|${unit.toLowerCase().trim()}`;
    if (addressUnitMap.has(key)) {
      isDuplicate = true;
      duplicateReason = 'Exact address + unit match';
      existingProp = addressUnitMap.get(key);
    }
  }
  
  // If no unit, check address only
  if (!isDuplicate && !unit) {
    const key = normalizeAddress(address);
    if (addressOnlyMap.has(key)) {
      isDuplicate = true;
      duplicateReason = 'Exact address match (no unit)';
      existingProp = addressOnlyMap.get(key);
    }
  }
  
  if (isDuplicate) {
    const price = parseFloat(getVal(row, 'price') || '0');
    const existingPrice = existingProp.price || 0;
    const priceDiff = Math.abs(price - existingPrice);
    const priceDiffPercent = existingPrice > 0 ? (priceDiff / existingPrice * 100).toFixed(1) : 0;
    
    duplicates.push({
      address,
      unit,
      listingId,
      reason: duplicateReason,
      existingId: existingProp.id,
      existingAddress: existingProp.address,
      newPrice: price,
      existingPrice: existingPrice,
      priceDiff: priceDiff,
      priceDiffPercent: priceDiffPercent,
      status: getVal(row, 'status'),
      existingStatus: existingProp.status
    });
    continue;
  }
  
  // Parse property data
  const price = parseFloat(getVal(row, 'price') || '0');
  const bedrooms = getVal(row, 'bedrooms');
  const bathrooms = getVal(row, 'bathrooms');
  const squareFeet = parseInt(getVal(row, 'square_feet') || '0') || null;
  const rooms = getVal(row, 'rooms');
  const yearBuilt = parseInt(getVal(row, 'year_built') || '0') || null;
  const daysOnMarket = parseInt(getVal(row, 'days_on_market') || '0') || null;
  
  const status = getVal(row, 'status') || 'rented';
  const listingType = getVal(row, 'listing_type') || 'rental';
  const propertyType = getVal(row, 'property_type') || 'apartment';
  
  const latitude = getVal(row, 'latitude');
  const longitude = getVal(row, 'longitude');
  
  const description = getVal(row, 'description');
  const videoUrl = getVal(row, 'video_url');
  const featured = parseInt(getVal(row, 'featured') || '0');
  const noFee = parseInt(getVal(row, 'no_fee') || '0');
  
  // Parse JSON fields
  const amenities = safeJSONParse(getVal(row, 'amenities'), []);
  const nearbyTransit = safeJSONParse(getVal(row, 'nearby_transit'), []);
  
  // Get image folder name
  const imageFolder = getVal(row, 'image_folder');
  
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
    imageFolder,
    images: [],
  });
}

console.log(`✅ Parsed ${newRecords.length + duplicates.length} total records from CSV`);
console.log(`   📗 ${newRecords.length} NEW properties (can be imported)`);
console.log(`   📕 ${duplicates.length} DUPLICATE properties (will be skipped)\n`);

// Step 3: Generate detailed duplicate report
if (duplicates.length > 0) {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('                    DUPLICATE PROPERTIES REPORT                 ');
  console.log('═══════════════════════════════════════════════════════════════\n');
  console.log('The following properties already exist in the database:\n');
  
  let report = '# Duplicate Properties Report\n\n';
  report += `Total duplicates found: ${duplicates.length}\n\n`;
  report += '| # | Address | Unit | Listing ID | Reason | New Price | Existing Price | Price Diff | Status |\n';
  report += '|---|---------|------|------------|--------|-----------|----------------|------------|--------|\n';
  
  duplicates.forEach((dup, index) => {
    console.log(`${index + 1}. ${dup.address}`);
    console.log(`   Unit: ${dup.unit || 'N/A'}`);
    console.log(`   Listing ID: ${dup.listingId}`);
    console.log(`   Reason: ${dup.reason}`);
    console.log(`   Existing DB ID: ${dup.existingId}`);
    console.log(`   New Price: $${dup.newPrice.toLocaleString()} | Existing: $${dup.existingPrice.toLocaleString()} | Diff: ${dup.priceDiffPercent}%`);
    console.log(`   Status: ${dup.status} | Existing: ${dup.existingStatus}`);
    console.log('');
    
    report += `| ${index + 1} | ${dup.address} | ${dup.unit || 'N/A'} | ${dup.listingId} | ${dup.reason} | $${dup.newPrice.toLocaleString()} | $${dup.existingPrice.toLocaleString()} | ${dup.priceDiffPercent}% | ${dup.status} |\n`;
  });
  
  writeFileSync('/home/ubuntu/property-showcase/duplicate-report.md', report);
  console.log('📄 Detailed report saved to: duplicate-report.md\n');
}

// Step 4: Check image availability
console.log('🖼️  Checking image availability...\n');

let propertiesWithImages = 0;
let propertiesWithoutImages = 0;
let totalImages = 0;

for (const record of newRecords) {
  const imageFolder = record.imageFolder;
  if (!imageFolder) {
    propertiesWithoutImages++;
    continue;
  }
  
  const sourceFolderPath = `${IMAGES_SOURCE_DIR}/${imageFolder}`;
  
  if (!existsSync(sourceFolderPath)) {
    propertiesWithoutImages++;
    continue;
  }
  
  // Get all image files from folder
  const imageFiles = readdirSync(sourceFolderPath).filter(file => {
    const ext = file.toLowerCase().split('.').pop();
    return ['jpg', 'jpeg', 'png', 'webp'].includes(ext) && !file.includes('metadata');
  });
  
  if (imageFiles.length > 0) {
    propertiesWithImages++;
    totalImages += imageFiles.length;
    record.imageCount = imageFiles.length;
  } else {
    propertiesWithoutImages++;
  }
}

console.log(`✅ ${propertiesWithImages} properties have images (${totalImages} total images)`);
console.log(`⚠️  ${propertiesWithoutImages} properties have no images\n`);

// Step 5: Summary report
console.log('═══════════════════════════════════════════════════════════════');
console.log('                      IMPORT ANALYSIS SUMMARY                   ');
console.log('═══════════════════════════════════════════════════════════════');
console.log(`Total records in CSV:              ${newRecords.length + duplicates.length}`);
console.log(`NEW properties (can import):       ${newRecords.length}`);
console.log(`DUPLICATE properties (skip):       ${duplicates.length}`);
console.log(`Properties with images:            ${propertiesWithImages}`);
console.log(`Properties without images:         ${propertiesWithoutImages}`);
console.log(`Total images available:            ${totalImages}`);
console.log('═══════════════════════════════════════════════════════════════\n');

// Step 6: Ask for confirmation
console.log('📋 NEXT STEPS:\n');
console.log('1. Review the duplicate report: duplicate-report.md');
console.log('2. Verify the numbers above match your expectations');
console.log('3. Run the import with: node execute-import.mjs\n');

// Save import data for next step
writeFileSync('/home/ubuntu/property-showcase/import-data.json', JSON.stringify({
  newRecords,
  duplicates,
  stats: {
    total: newRecords.length + duplicates.length,
    new: newRecords.length,
    duplicates: duplicates.length,
    withImages: propertiesWithImages,
    withoutImages: propertiesWithoutImages,
    totalImages
  }
}, null, 2));

console.log('✅ Analysis complete! Import data saved to import-data.json\n');

process.exit(0);
