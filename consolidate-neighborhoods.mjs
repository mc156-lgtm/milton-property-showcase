import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema.ts';
import { eq, sql } from 'drizzle-orm';

const db = drizzle(process.env.DATABASE_URL);

// Consolidation mapping: variation → standard name
const CONSOLIDATION_MAP = {
  // Harlem variations
  'South Harlem': 'Harlem',
  
  // Hudson Heights is part of Washington Heights (optional - keeping separate for now)
  // 'Hudson Heights': 'Washington Heights',
  
  // Add more mappings as needed
};

console.log('🔍 Neighborhood Consolidation Script\n');
console.log('Consolidation mappings:');
Object.entries(CONSOLIDATION_MAP).forEach(([from, to]) => {
  console.log(`  "${from}" → "${to}"`);
});
console.log('');

// Step 1: Check how many properties will be affected
console.log('📊 Checking affected properties...\n');

const affectedCounts = {};
for (const [oldName, newName] of Object.entries(CONSOLIDATION_MAP)) {
  const count = await db.select({ count: sql`count(*)` })
    .from(properties)
    .where(eq(properties.neighborhood, oldName));
  
  affectedCounts[oldName] = Number(count[0].count);
  console.log(`  "${oldName}": ${affectedCounts[oldName]} properties will become "${newName}"`);
}

const totalAffected = Object.values(affectedCounts).reduce((sum, count) => sum + count, 0);
console.log(`\n  Total properties to update: ${totalAffected}\n`);

if (totalAffected === 0) {
  console.log('✅ No properties need consolidation. All neighborhoods are already standardized!');
  process.exit(0);
}

// Step 2: Execute updates
console.log('🔄 Executing consolidation updates...\n');

let totalUpdated = 0;
for (const [oldName, newName] of Object.entries(CONSOLIDATION_MAP)) {
  if (affectedCounts[oldName] > 0) {
    const result = await db.update(properties)
      .set({ neighborhood: newName })
      .where(eq(properties.neighborhood, oldName));
    
    console.log(`  ✅ Updated "${oldName}" → "${newName}" (${affectedCounts[oldName]} properties)`);
    totalUpdated += affectedCounts[oldName];
  }
}

console.log(`\n✅ Consolidation complete! Updated ${totalUpdated} properties.\n`);

// Step 3: Verify results
console.log('📊 Verifying consolidated neighborhoods...\n');

const finalNeighborhoods = await db.select({ 
  neighborhood: properties.neighborhood,
  count: sql`count(*)`
}).from(properties)
  .where(sql`neighborhood IS NOT NULL AND neighborhood != ''`)
  .groupBy(properties.neighborhood)
  .orderBy(sql`count(*) DESC`);

console.log(`Total unique neighborhoods after consolidation: ${finalNeighborhoods.length}`);
console.log('\nTop 15 neighborhoods:');
finalNeighborhoods.slice(0, 15).forEach((row, index) => {
  console.log(`  ${(index + 1).toString().padStart(2)}. ${row.neighborhood.padEnd(30)} ${row.count} properties`);
});

// Check for Harlem specifically
const harlemRow = finalNeighborhoods.find(row => row.neighborhood === 'Harlem');
if (harlemRow) {
  console.log(`\n✅ Harlem now has ${harlemRow.count} properties (consolidated from South Harlem)`);
}

process.exit(0);
