import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

const results = await db.execute('SELECT id, address, slug FROM properties WHERE address LIKE "%31 Park Terrace West%" ORDER BY address');

console.log(JSON.stringify(results[0], null, 2));

await connection.end();
process.exit(0);
