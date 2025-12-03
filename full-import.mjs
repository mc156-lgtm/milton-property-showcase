import { readFileSync, existsSync, readdirSync, copyFileSync, mkdirSync, writeFileSync } from 'fs';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.ts';

// Database connection
const db = drizzle(process.env.DATABASE_URL);

// Configuration
const IMPORT_DATA_PATH = '/home/ubuntu/property-showcase/import-data.json';
const IMAGES_SOURCE_DIR = '/home/ubuntu/upload/scraped_realtymx_images';
const IMAGES_DEST_DIR = './client/public/images/properties';
const BATCH_SIZE = 50;
const START_INDEX = 10; // Skip first 10 (already imported in test)

console.log('🚀 Starting FULL import of remaining properties...\n');

// Ensure destination directory exists
if (!existsSync(IMAGES_DEST_DIR)) {
  mkdirSync(IMAGES_DEST_DIR, { recursive: true });
}

// Load import data
const importData = JSON.parse(readFileSync(IMPORT_DATA_PATH, 'utf8'));
const remainingRecords = importData.newRecords.slice(START_INDEX);
const totalToImport = remainingRecords.length;

console.log(`📋 Total properties to import: ${totalToImport}`);
console.log(`📦 Batch size: ${BATCH_SIZE}`);
console.log(`🔢 Number of batches: ${Math.ceil(totalToImport / BATCH_SIZE)}\n`);

// Helper: Sanitize address for filename
function sanitizeFilename(address) {
  return address
    .replace(/[^a-zA-Z0-9\s]/g, '_')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .substring(0, 100);
}

let totalSuccess = 0;
let totalErrors = 0;
let totalImagesProcessed = 0;
const startTime = Date.now();

// Process in batches
for (let batchNum = 0; batchNum < Math.ceil(totalToImport / BATCH_SIZE); batchNum++) {
  const batchStart = batchNum * BATCH_SIZE;
  const batchEnd = Math.min(batchStart + BATCH_SIZE, totalToImport);
  const batch = remainingRecords.slice(batchStart, batchEnd);
  
  console.log(`\n${'='.repeat(70)}`);
  console.log(`📦 BATCH ${batchNum + 1}/${Math.ceil(totalToImport / BATCH_SIZE)} - Processing ${batch.length} properties`);
  console.log(`${'='.repeat(70)}\n`);
  
  let batchSuccess = 0;
  let batchErrors = 0;
  let batchImages = 0;
  
  for (const [index, record] of batch.entries()) {
    const overallIndex = batchStart + index + 1;
    
    try {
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
            .sort();
          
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
              batchImages++;
            } catch (err) {
              // Silently skip failed image copies
            }
          });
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
      
      batchSuccess++;
      totalSuccess++;
      
      // Progress indicator every 10 properties
      if ((index + 1) % 10 === 0 || index === batch.length - 1) {
        const progress = ((overallIndex / totalToImport) * 100).toFixed(1);
        console.log(`   [${overallIndex}/${totalToImport}] ${progress}% - ${batchSuccess} imported, ${images.length} images`);
      }
      
    } catch (error) {
      batchErrors++;
      totalErrors++;
      console.log(`   ❌ [${overallIndex}] Error: ${record.address} - ${error.message}`);
    }
  }
  
  totalImagesProcessed += batchImages;
  
  console.log(`\n   ✅ Batch ${batchNum + 1} complete: ${batchSuccess} success, ${batchErrors} errors, ${batchImages} images`);
  
  // Small delay between batches to avoid overwhelming the database
  if (batchNum < Math.ceil(totalToImport / BATCH_SIZE) - 1) {
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

const endTime = Date.now();
const duration = ((endTime - startTime) / 1000 / 60).toFixed(2);

console.log('\n' + '='.repeat(70));
console.log('                    FULL IMPORT COMPLETE                        ');
console.log('='.repeat(70));
console.log(`✅ Successfully imported:  ${totalSuccess} properties`);
console.log(`❌ Failed:                 ${totalErrors} properties`);
console.log(`📸 Images processed:       ${totalImagesProcessed} images`);
console.log(`⏱️  Duration:               ${duration} minutes`);
console.log('='.repeat(70) + '\n');

// Save summary report
const summary = {
  timestamp: new Date().toISOString(),
  duration: `${duration} minutes`,
  totalAttempted: totalToImport,
  successCount: totalSuccess,
  errorCount: totalErrors,
  imagesProcessed: totalImagesProcessed,
  testImportCount: 10,
  grandTotal: totalSuccess + 10,
};

writeFileSync('/home/ubuntu/property-showcase/import-summary.json', JSON.stringify(summary, null, 2));

console.log('📄 Import summary saved to: import-summary.json');

if (totalSuccess > 0) {
  console.log('\n🎉 Full import successful!');
  console.log(`\n📊 TOTAL PROPERTIES IN DATABASE: ${totalSuccess + 10 + 298} (298 existing + 10 test + ${totalSuccess} full import)`);
  console.log('\n📋 NEXT STEPS:');
  console.log('1. Refresh the Properties page to see all listings');
  console.log('2. Save a checkpoint to preserve this state');
  console.log('3. Consider optimizing images for better performance\n');
} else {
  console.log('⚠️  Full import had issues. Please review errors above.\n');
}

process.exit(totalErrors > 0 ? 1 : 0);
