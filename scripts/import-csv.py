import csv
import json
import sys

csv_file = '/home/ubuntu/upload/dataset_apify-streeteasy-1cheerio-milton_2025-04-18_22-01-52-5552.csv'

properties = []

with open(csv_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        # Extract relevant fields
        prop = {
            'address': row.get('listing/address/fullAddress', ''),
            'unit': row.get('listing/address/unit', ''),
            'neighborhood': row.get('listing/address/neighborhood/name', ''),
            'borough': row.get('listing/address/borough/name', ''),
            'zipcode': row.get('listing/address/zipCode', ''),
            'latitude': row.get('listing/address/latitude', ''),
            'longitude': row.get('listing/address/longitude', ''),
            'price': row.get('listing/displayPrice', '0'),
            'bedrooms': row.get('listing/bedrooms', ''),
            'bathrooms': row.get('listing/bathrooms', ''),
            'squareFeet': row.get('listing/squareFeet', ''),
            'images': [],
        }
        
        # Collect image URLs
        for i in range(20):
            img_key = f'og:image/{i}'
            if img_key in row and row[img_key]:
                prop['images'].append(row[img_key])
        
        if prop['address']:
            properties.append(prop)

print(f"Parsed {len(properties)} properties from CSV")

# Write to JSON
with open('/tmp/properties_from_csv.json', 'w') as f:
    json.dump(properties, f, indent=2)

print(f"Wrote properties to /tmp/properties_from_csv.json")
