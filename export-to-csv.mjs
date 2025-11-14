import mysql from 'mysql2/promise';
import fs from 'fs';

const connection = await mysql.createConnection(process.env.DATABASE_URL);

const [rows] = await connection.execute('SELECT * FROM properties ORDER BY id');

console.log(`Found ${rows.length} properties`);

// CSV headers
const headers = [
  'id', 'address', 'street_address', 'unit', 'neighborhood', 'borough', 'zip_code',
  'latitude', 'longitude', 'price', 'bedrooms', 'bathrooms', 'square_feet', 'rooms',
  'status', 'listing_type', 'property_type', 'featured', 'no_fee',
  'description', 'amenities', 'features', 'nearby_transit',
  'rental_history', 'price_history', 'video_url', 'days_on_market', 'year_built'
];

// Helper to escape CSV values
function escapeCsv(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

// Build CSV
let csv = headers.join(',') + '\n';

for (const row of rows) {
  const values = [
    row.id,
    row.address,
    row.streetAddress,
    row.unit || '',
    row.neighborhood || '',
    row.borough || '',
    row.zipCode || '',
    row.latitude || '',
    row.longitude || '',
    row.price || '',
    row.bedrooms || '',
    row.bathrooms || '',
    row.squareFeet || '',
    row.rooms || '',
    row.status || 'rented',
    row.listingType || 'rental',
    row.propertyType || 'apartment',
    row.featured ? 1 : 0,
    row.noFee ? 1 : 0,
    (row.description || '').replace(/\n/g, ' ').replace(/\r/g, ''),
    JSON.stringify(row.amenities || []),
    JSON.stringify(row.features || []),
    JSON.stringify(row.nearbyTransit || []),
    JSON.stringify(row.rentalHistory || []),
    JSON.stringify(row.priceHistory || []),
    row.videoUrl || '',
    row.daysOnMarket || '',
    row.yearBuilt || ''
  ];
  
  csv += values.map(escapeCsv).join(',') + '\n';
}

fs.writeFileSync('/home/ubuntu/property-showcase/closed_deals_export.csv', csv);
console.log('Export complete: closed_deals_export.csv');
console.log(`Total properties exported: ${rows.length}`);

await connection.end();
