import { getDb } from './server/db.js';

async function exportCSV() {
  const db = await getDb();
  const result = await db.execute('SELECT id, name, slug, borough FROM neighborhoods ORDER BY borough, name');
  
  console.log('id,name,slug,borough');
  for (const row of result[0]) {
    console.log(`${row.id},"${row.name}","${row.slug}","${row.borough}"`);
  }
}

exportCSV().catch(console.error).finally(() => process.exit(0));
