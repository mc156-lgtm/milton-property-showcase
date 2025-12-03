import { readFileSync, existsSync, readdirSync, copyFileSync, mkdirSync } from 'fs';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.ts';

// Database connection
const db = drizzle(process.env.DATABASE_URL);

// Configuration
const IMPORT_DATA_PATH = '/home/ubuntu/property-showcase/import-data.json';
const IMAGES_SOURCE_DIR = '/home/ubuntu/upload/scraped_realtymx_images';
const IMAGES_DEST_DIR = './client/public/images/properties';
const TEST_COUNT = 10;

console.log('🧪 Starting TEST import of 10 properties...\n');

// Ensure destination directory exists
if (!existsSync(IMAGES_DEST_DIR)) {
  mkdirSync(IMAGES_DEST_DIR, { recursive: true });
}

// Load import data
const importData = JSON.parse(readFileSync(IMPORT_DATA_PATH, 'utf8'));
const testRecords = importData.newRecords.slice(0, TEST_COUNT);

console.log(`📋 Selected ${testRecords.length} properties for test import\n`);

// Helper: Sanitize address for filename
function sanitizeFilename(address) {
  return address
    .replace(/[^a-zA-Z0-9\s]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .substring(0, 100);
}

let successCount = 0;
let errorCount = 0;
let totalImagesProcessed = 0;

for (const [index, record] of testRecords.entries()) {
  try {
    console.log(`\n[${index + 1}/${testRecords.length}] Importing: ${record.address}`);
    
    // Process images first
    const images = [];
    const imageFolder = record.imageFolder;
    
    if (imageFolder) {
      const sourceFolderPath = `${IMAGES_SOURCE_DIR}/${imageFolder}`;
      
      if (existsSync(sourceFolderPath)) {
        // Get all image files
        const imageFiles = readdirSync(sourceFolderPath)
          .filter(file => {
            const ext = file.toLowerCase().split('.').pop();
            return ['jpg', 'jpeg', 'png', 'webp'].includes(ext) && !file.includes('metadata');
          })
          .sort(); // Sort to maintain consistent order
        
        // Copy images with new naming convention
        const sanitizedAddress = sanitizeFilename(record.address);
        
        imageFiles.forEach((file, imgIndex) => {
          const ext = file.split('.').pop();
          const newFilename = `${sanitizedAddress}_${imgIndex}.${ext}`;
          const sourcePath = `${sourceFolderPath}/${file}`;
          const destPath = `${IMAGES_DEST_DIR}/${newFilename}`;
          
          try {
            copyFileSync(sourcePath, destPath);
            images.push(`/images/properties/${newFilename}`);
            totalImagesProcessed++;
          } catch (err) {
            console.log(`   ⚠️  Failed to copy image ${file}: ${err.message}`);
          }
        });
        
        console.log(`   📸 Processed ${images.length} images`);
      } else {
        console.log(`   ⚠️  Image folder not found: ${imageFolder}`);
      }
    }
    
    // Prepare property data for database
    const propertyData = {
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
      videoUrl: record.videoUrl,
      yearBuilt: record.yearBuilt,
      daysOnMarket: record.daysOnMarket,
      slug: record.slug,
      images: JSON.stringify(images),
      mainImage: images[0] || null,
    };
    
    // Insert into database
    await db.insert(properties).values(propertyData);
    
    console.log(`   ✅ Successfully imported`);
    console.log(`   🔗 URL: /properties/${record.slug}`);
    successCount++;
    
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
    errorCount++;
  }
}

console.log('\n═══════════════════════════════════════════════════════════════');
console.log('                    TEST IMPORT COMPLETE                        ');
console.log('═══════════════════════════════════════════════════════════════');
console.log(`✅ Successfully imported:  ${successCount} properties`);
console.log(`❌ Failed:                 ${errorCount} properties`);
console.log(`📸 Images processed:       ${totalImagesProcessed} images`);
console.log('═══════════════════════════════════════════════════════════════\n');

if (successCount > 0) {
  console.log('🎉 Test import successful!');
  console.log('\n📋 NEXT STEPS:');
  console.log('1. Check the Properties page to see the new listings');
  console.log('2. Click on a property to verify detail page works');
  console.log('3. Verify images display correctly');
  console.log('4. If everything looks good, run: node full-import.mjs\n');
} else {
  console.log('⚠️  Test import had issues. Please review errors above.\n');
}

process.exit(errorCount > 0 ? 1 : 0);
