import csv
import json
import os
import re
import sys

csv_file = '/home/ubuntu/upload/dataset_apify-streeteasy-1cheerio-milton_2025-04-18_22-01-52-5552.csv'
images_dir = '/home/ubuntu/property-showcase/client/public/images/properties'

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text

def get_property_images(address, unit=''):
    """Find images matching the property address"""
    if not address:
        return []
    
    # Create search patterns
    search_base = address.replace(' ', '_').replace('#', '_').replace('/', '_')
    search_base = re.sub(r'[^\w_]', '', search_base)
    
    images = []
    try:
        for filename in os.listdir(images_dir):
            if search_base in filename and filename.endswith(('.jpg', '.jpeg', '.png', '.webp')):
                images.append(f'/images/properties/{filename}')
    except Exception as e:
        print(f"Error finding images for {address}: {e}", file=sys.stderr)
    
    return sorted(images)[:20]  # Limit to 20 images per property

def safe_int(value, default=0):
    """Safely convert to int"""
    if not value:
        return default
    try:
        return int(re.sub(r'[^\d]', '', str(value)))
    except:
        return default

def safe_float(value, default=0.0):
    """Safely convert to float"""
    if not value:
        return default
    try:
        return float(re.sub(r'[^\d.]', '', str(value)))
    except:
        return default

properties = []
skipped = 0
slug_counts = {}  # Track slug usage to ensure uniqueness

print("Parsing CSV file...", file=sys.stderr)

with open(csv_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    
    for idx, row in enumerate(reader):
        if idx % 50 == 0:
            print(f"Processing row {idx}...", file=sys.stderr)
        
        # Extract address
        address = (
            row.get('listing/address/fullAddress') or
            row.get('building/address/street') or
            ''
        ).strip()
        
        if not address:
            skipped += 1
            continue
        
        # Extract location details
        neighborhood = row.get('listing/address/neighborhood/name', '').strip()
        borough = row.get('listing/address/borough/name', '').strip()
        zipcode = row.get('listing/address/zipCode', '').strip()
        unit = row.get('listing/address/unit', '').strip()
        
        # Extract price - try multiple fields
        price = safe_int(
            row.get('listing/pricing/price') or
            row.get('listing/latestListing/pricing/price') or
            row.get('contactBoxInitialData/initialPageFlow/page/elements/0/config/primary/actionData/context/listing/pricing/price') or
            '0'
        )
        
        # Extract property details
        bedrooms = row.get('listing/bedrooms', '').strip()
        bathrooms = row.get('listing/bathrooms', '').strip()
        sqft = safe_int(row.get('listing/squareFeet', ''), None)
        
        # Extract amenities and features
        amenities_str = row.get('listing/amenities', '')
        features_str = row.get('listing/features', '')
        
        # Extract description
        description = row.get('listing/description', '').strip()
        
        # Extract building info
        building_address = row.get('building/address/street', '').strip()
        
        # Find matching images
        images = get_property_images(address, unit)
        
        # Create unique slug
        base_slug = slugify(f"{address}-{unit}" if unit else address)
        if base_slug in slug_counts:
            slug_counts[base_slug] += 1
            unique_slug = f"{base_slug}-{slug_counts[base_slug]}"
        else:
            slug_counts[base_slug] = 0
            unique_slug = base_slug
        
        # Create property object
        prop = {
            'address': address,
            'unit': unit,
            'neighborhood': neighborhood,
            'borough': borough,
            'zipcode': zipcode,
            'price': price,
            'bedrooms': bedrooms,
            'bathrooms': bathrooms,
            'squareFeet': sqft,
            'description': description[:2000] if description else '',  # Limit description length
            'images': json.dumps(images),
            'amenities': amenities_str[:1000] if amenities_str else '',
            'features': features_str[:1000] if features_str else '',
            'buildingAddress': building_address if building_address != address else '',
            'slug': unique_slug,
            'featured': 1 if len(images) >= 5 and price > 0 else 0,
            'rented': 0,
        }
        
        properties.append(prop)

print(f"\nParsed {len(properties)} properties", file=sys.stderr)
print(f"Skipped {skipped} rows without address", file=sys.stderr)
print(f"Properties with price: {len([p for p in properties if p['price'] > 0])}", file=sys.stderr)
print(f"Properties with images: {len([p for p in properties if json.loads(p['images'])])}", file=sys.stderr)

# Output as JSON for import
print(json.dumps(properties, indent=2))
