#!/usr/bin/env node
/**
 * Update neighborhoods table with cleaned Gemini content
 * 
 * This script reads the parsed neighborhood data and updates the database
 * using Drizzle ORM for safe, type-checked updates.
 */

import { drizzle } from 'drizzle-orm/mysql2';
import { eq } from 'drizzle-orm';
import { readFileSync } from 'fs';
import { neighborhoods } from '../drizzle/schema.js';

// Load environment variables
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('❌ DATABASE_URL not found in environment');
  process.exit(1);
}

// Initialize database
const db = drizzle(DATABASE_URL);

// Load parsed neighborhood data
const neighborhoodsData = JSON.parse(
  readFileSync('/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json', 'utf-8')
);

console.log('=' .repeat(80));
console.log('UPDATING NEIGHBORHOODS WITH GEMINI CONTENT');
console.log('=' .repeat(80));
console.log(`\nLoaded ${neighborhoodsData.length} neighborhoods from JSON`);
console.log('');

let updated = 0;
let notFound = 0;
let errors = 0;

for (const hood of neighborhoodsData) {
  try {
    // Build features JSON
    const features = {};
    if (hood.housing_stock) {
      features.housing = hood.housing_stock;
    }
    if (hood.vibe) {
      features.vibe = hood.vibe;
    }
    if (hood.commute_time) {
      features.commuteTime = hood.commute_time;
    }
    if (hood.amenities) {
      features.amenities = hood.amenities;
    }

    // Build demographics JSON
    const demographics = hood.demographics ? { description: hood.demographics } : null;

    // Build transit JSON
    const transit = hood.transit
      ? { description: hood.transit, commuteTime: hood.commute_time }
      : null;

    // Build schools JSON
    const schools = hood.schools ? [{ description: hood.schools }] : null;

    // Prepare update data
    const updateData = {
      description: hood.overview || null,
      features: features && Object.keys(features).length > 0 ? JSON.stringify(features) : null,
      demographics: demographics ? JSON.stringify(demographics) : null,
      transit: transit ? JSON.stringify(transit) : null,
      schools: schools ? JSON.stringify(schools) : null,
    };

    // Remove null values
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === null) {
        delete updateData[key];
      }
    });

    // Update neighborhood by name
    const result = await db
      .update(neighborhoods)
      .set(updateData)
      .where(eq(neighborhoods.name, hood.name));

    if (result.rowsAffected > 0) {
      console.log(`✅ Updated: ${hood.name} (${hood.borough})`);
      updated++;
    } else {
      console.log(`⚠️  Not found in DB: ${hood.name} (${hood.borough})`);
      notFound++;
    }
  } catch (error) {
    console.error(`❌ Error updating ${hood.name}:`, error.message);
    errors++;
  }
}

console.log('');
console.log('=' .repeat(80));
console.log('UPDATE COMPLETE');
console.log('=' .repeat(80));
console.log(`✅ Updated: ${updated}`);
console.log(`⚠️  Not found: ${notFound}`);
console.log(`❌ Errors: ${errors}`);
console.log('=' .repeat(80));

process.exit(0);
