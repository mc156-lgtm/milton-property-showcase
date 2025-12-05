import { drizzle } from 'drizzle-orm/mysql2';
import { eq } from 'drizzle-orm';
import { properties } from './drizzle/schema.ts';

const db = drizzle(process.env.DATABASE_URL);

const featured = await db.select().from(properties).where(eq(properties.featured, true)).limit(10);

console.log('Featured Properties:');
featured.forEach(p => {
  console.log(`\nID: ${p.id}`);
  console.log(`Address: ${p.address}`);
  console.log(`Slug: ${p.slug}`);
  console.log(`Images: ${p.images ? JSON.parse(p.images).length : 0} images`);
  if (p.images) {
    const imgs = JSON.parse(p.images);
    console.log(`First 3 images: ${imgs.slice(0, 3).join(', ')}`);
  }
});

process.exit(0);
