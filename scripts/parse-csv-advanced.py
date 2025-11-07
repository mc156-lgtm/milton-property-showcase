import csv
import json
import os
import re

csv_file = '/home/ubuntu/upload/dataset_apify-streeteasy-1cheerio-milton_2025-04-18_22-01-52-5552.csv'
images_dir = '/home/ubuntu/property-showcase/client/public/images/properties'

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text

def get_property_images(address):
    """Find images matching the property address"""
    if not address:
        return []
    
    # Create search pattern from address
    search_base = address.replace(' ', '_').replace('#', '_').replace('/', '_')
    search_base = re.sub(r'[^\w_]', '', search_base)
    
    images = []
    try:
        for filename in os.listdir(images_dir):
            if search_base in filename and filename.endswith(('.jpg', '.jpeg', '.png', '.webp')):
                images.append(f'/images/properties/{filename}')
    except Exception as e:
        print(f"Error finding images for {address}: {e}")
    
    return images[:20]  # Limit to 20 images per property

properties = []
skipped = 0

print("Parsing CSV file...")

with open(csv_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    
    for idx, row in enumerate(reader):
        if idx % 100 == 0:
            print(f"Processing row {idx}...")
        
        # Try to extract address from various fields
        address = (
            row.get('listing/address/fullAddress') or
            row.get('building/address/street') or
            row.get('contactBoxInitialData/initialPageFlow/page/elements/0/config/primary/actionData/context/listingAddress') or
            ''
        ).strip()
        
        if not address:
            skipped += 1
            continue
        
        # Extract other fields
        neighborhood = row.get('listing/address/neighborhood/name', '')
        borough = row.get('listing/address/borough/name', '')
        zipcode = row.get('listing/address/zipCode', '')
        
        # Try to get price
        price_str = row.get('listing/displayPrice', '0')
        try:
            price = int(re.sub(r'[^\d]', '', price_str)) if price_str else 0
        except:
            price = 0
        
        bedrooms = row.get('listing/bedrooms', '')
        bathrooms = row.get('listing/bathrooms', '')
        sqft = row.get('listing/squareFeet', '')
        
        # Get unit number
        unit = row.get('listing/address/unit', '')
        
        # Find matching images
        images = get_property_images(address)
        
        prop = {
            'address': address,
            'unit': unit,
            'neighborhood': neighborhood,
            'borough': borough,
            'zipcode': zipcode,
            'price': price,
            'bedrooms': bedrooms,
            'bathrooms': bathrooms,
            'squareFeet': int(sqft) if sqft and sqft.isdigit() else None,
            'images': images,
            'slug': slugify(address)
        }
        
        properties.append(prop)

print(f"\nParsed {len(properties)} properties")
print(f"Skipped {skipped} rows without address")

# Write to JSON
output_file = '/tmp/properties_parsed.json'
with open(output_file, 'w') as f:
    json.dump(properties, f, indent=2)

print(f"Wrote to {output_file}")

# Show sample
if properties:
    print("\nSample property:")
    print(json.dumps(properties[0], indent=2))
