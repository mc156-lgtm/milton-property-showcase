import mysql.connector
import csv
import json
import os
from datetime import datetime

# Database connection
db = mysql.connector.connect(
    host=os.environ.get('DB_HOST', 'gateway01.us-east-1.prod.aws.tidbcloud.com'),
    port=int(os.environ.get('DB_PORT', '4000')),
    user=os.environ.get('DB_USER'),
    password=os.environ.get('DB_PASSWORD'),
    database=os.environ.get('DB_NAME'),
    ssl_ca='/etc/ssl/certs/ca-certificates.crt'
)

cursor = db.cursor(dictionary=True)

# Query all properties
cursor.execute("SELECT * FROM properties ORDER BY id")
properties = cursor.fetchall()

print(f"Found {len(properties)} properties to export")

# CSV headers matching the import format
headers = [
    'id', 'address', 'street_address', 'unit', 'neighborhood', 'borough', 'zip_code',
    'latitude', 'longitude', 'price', 'bedrooms', 'bathrooms', 'square_feet', 'rooms',
    'status', 'listing_type', 'property_type', 'featured', 'no_fee',
    'description', 'amenities', 'features', 'nearby_transit',
    'rental_history', 'price_history', 'video_url', 'days_on_market', 'year_built'
]

# Write to CSV
output_file = '/home/ubuntu/property-showcase/closed_deals_export.csv'
with open(output_file, 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=headers)
    writer.writeheader()
    
    for prop in properties:
        # Convert JSON fields to strings
        row = {
            'id': prop['id'],
            'address': prop['address'],
            'street_address': prop['streetAddress'],
            'unit': prop['unit'] or '',
            'neighborhood': prop['neighborhood'] or '',
            'borough': prop['borough'] or '',
            'zip_code': prop['zipCode'] or '',
            'latitude': prop['latitude'] or '',
            'longitude': prop['longitude'] or '',
            'price': prop['price'] or '',
            'bedrooms': prop['bedrooms'] or '',
            'bathrooms': prop['bathrooms'] or '',
            'square_feet': prop['squareFeet'] or '',
            'rooms': prop['rooms'] or '',
            'status': prop['status'] or 'rented',
            'listing_type': prop['listingType'] or 'rental',
            'property_type': prop['propertyType'] or 'apartment',
            'featured': 1 if prop['featured'] else 0,
            'no_fee': 1 if prop['noFee'] else 0,
            'description': (prop['description'] or '').replace('\n', ' ').replace('\r', ''),
            'amenities': json.dumps(prop['amenities']) if prop['amenities'] else '[]',
            'features': json.dumps(prop['features']) if prop['features'] else '[]',
            'nearby_transit': json.dumps(prop['nearbyTransit']) if prop['nearbyTransit'] else '[]',
            'rental_history': json.dumps(prop['rentalHistory']) if prop['rentalHistory'] else '[]',
            'price_history': json.dumps(prop['priceHistory']) if prop['priceHistory'] else '[]',
            'video_url': prop['videoUrl'] or '',
            'days_on_market': prop['daysOnMarket'] or '',
            'year_built': prop['yearBuilt'] or ''
        }
        writer.writerow(row)

print(f"Export complete: {output_file}")
print(f"Total properties exported: {len(properties)}")

cursor.close()
db.close()
