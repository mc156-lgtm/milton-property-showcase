# Property Import Instructions

## Overview

This document provides detailed instructions for importing new property listings into the Milton Coste Real Estate website. The import system supports listing ID-based image folders and includes automatic duplicate detection to prevent data conflicts.

---

## Data Requirements

### CSV File Format

Your property data should be provided in a CSV file with the following required columns. The system is flexible with column names, but the data must be properly formatted.

#### Required Columns

| Column Name | Description | Example | Notes |
|------------|-------------|---------|-------|
| `listing_id` | Unique identifier for the listing | `12345678` | Used to match image folders |
| `address` | Full property address | `123 Main Street #4B` | Must be unique |
| `street_address` | Building street address | `123 Main Street` | Without unit number |
| `unit` | Apartment/unit number | `4B` | Leave empty for houses |
| `neighborhood` | Neighborhood name | `Park Slope` | Must match existing neighborhoods |
| `borough` | NYC borough | `Brooklyn` | Manhattan, Brooklyn, Queens, Bronx, Staten Island |
| `zip_code` | ZIP code | `11215` | 5-digit format |
| `price` | Monthly rent or sale price | `3500` | Numbers only, no $ or commas |
| `bedrooms` | Number of bedrooms | `2` | Use 0 for studios |
| `bathrooms` | Number of bathrooms | `1.5` | Use .5 for half baths |
| `square_feet` | Property size in sq ft | `850` | Leave empty if unknown |
| `status` | Current listing status | `available` | Options: available, rented, sold, pending |
| `listing_type` | Type of listing | `rental` | Options: rental, sale |
| `property_type` | Type of property | `apartment` | Options: apartment, condo, co-op, townhouse, house |

#### Optional Columns

| Column Name | Description | Example | Format |
|------------|-------------|---------|--------|
| `latitude` | GPS latitude | `40.7128` | Decimal format |
| `longitude` | GPS longitude | `-74.0060` | Decimal format |
| `rooms` | Total room count | `4` | Integer |
| `year_built` | Building construction year | `1920` | 4-digit year |
| `days_on_market` | Days since listing | `15` | Integer |
| `description` | Property description | `Beautiful 2BR...` | Plain text, no HTML |
| `video_url` | YouTube or Vimeo URL | `https://youtube.com/...` | Full URL |
| `featured` | Featured listing flag | `1` or `0` | 1 = yes, 0 = no |
| `no_fee` | No broker fee flag | `1` or `0` | 1 = yes, 0 = no |
| `amenities` | Building/unit amenities | See below | JSON array format |
| `nearby_transit` | Transit stations | See below | JSON array format |

### JSON Field Formats

#### Amenities Format

Amenities should be provided as a JSON array of uppercase strings with underscores:

```json
["ELEVATOR", "DOORMAN", "GYM", "ROOF_DECK", "LAUNDRY", "PARKING", "BIKE_ROOM"]
```

**Supported Amenities:**
- `ELEVATOR` - Building has elevator
- `DOORMAN` - Full-time or part-time doorman
- `CONCIERGE` - Concierge service
- `GYM` - Fitness center
- `POOL` - Swimming pool
- `ROOF_DECK` - Rooftop terrace
- `LAUNDRY` - In-building laundry
- `PARKING` - Parking available
- `BIKE_ROOM` - Bicycle storage
- `STORAGE` - Storage units
- `OUTDOOR_SPACE` - Private outdoor space
- `DISHWASHER` - In-unit dishwasher
- `WASHER_DRYER` - In-unit washer/dryer
- `PETS_ALLOWED` - Pets permitted
- `FIOS_AVAILABLE` - Fiber internet available

#### Transit Format

Nearby transit stations should be provided as a JSON array of objects:

```json
[
  {
    "name": "Union Square",
    "distance": "0.2",
    "routes": ["4", "5", "6", "L", "N", "Q", "R", "W"]
  },
  {
    "name": "14th St",
    "distance": "0.3",
    "routes": ["1", "2", "3"]
  }
]
```

Each station object requires:
- `name` - Station name (string)
- `distance` - Distance in miles (string, decimal format)
- `routes` - Array of subway lines or "Ferry" (array of strings)

---

## Image Folder Structure

Images must be organized in folders named by listing ID. The import script will automatically process and rename images to match the address-based naming convention used by the website.

### Folder Organization

```
/upload/
├── property-images/
│   ├── 12345678/
│   │   ├── image1.jpg
│   │   ├── image2.jpg
│   │   ├── image3.jpg
│   │   └── ...
│   ├── 12345679/
│   │   ├── photo1.png
│   │   ├── photo2.png
│   │   └── ...
│   └── ...
```

### Image Requirements

The system supports the following image formats and specifications:

| Requirement | Specification |
|------------|---------------|
| **Formats** | JPG, JPEG, PNG, WEBP |
| **Max file size** | 10MB per image |
| **Recommended size** | 1920×1080 pixels or larger |
| **Aspect ratio** | 3:2 recommended for best display |
| **Naming** | Any filename (will be auto-renamed) |
| **Max images** | 20 images per property |

### Image Processing

The import script will automatically:

1. Match listing IDs from CSV to image folders
2. Convert images to WebP format for optimal performance
3. Rename images using the address-based convention: `{Address}_{index}.webp`
4. Copy images to `/client/public/images/properties/`
5. Update database with image paths

---

## Duplicate Detection

The import system includes robust duplicate detection to prevent importing properties that already exist in the database.

### Duplicate Matching Logic

Properties are considered duplicates if they match on **any** of the following criteria:

1. **Exact address match** - Full address including unit number
2. **Building + unit match** - Street address and unit combination
3. **Listing ID match** - If listing ID already exists in database

### Duplicate Handling Options

When duplicates are detected, you can choose how to handle them:

| Option | Behavior | Use Case |
|--------|----------|----------|
| **Skip** | Leave existing property unchanged | Default - safest option |
| **Update** | Update existing property with new data | Refresh pricing or details |
| **Replace** | Delete old and insert new | Complete data refresh |

The import script will generate a detailed report showing:
- Number of new properties to import
- Number of duplicates detected
- Specific addresses that are duplicates
- Recommended action for each duplicate

---

## Import Process

### Step 1: Prepare Your Data

Ensure your CSV file and image folders are ready according to the specifications above. Review the example CSV template provided in `/upload/import-template.csv`.

### Step 2: Upload Files

Upload your files to the server:

1. **CSV file** → `/upload/properties-import.csv`
2. **Image folders** → `/upload/property-images/{listing_id}/`

You can upload via SFTP, SCP, or the web interface.

### Step 3: Run Duplicate Check

Before importing, run the duplicate detection script to preview what will be imported:

```bash
cd /home/ubuntu/property-showcase
node check-duplicates.mjs
```

This will generate a report showing:
- Total properties in CSV
- New properties (no duplicates)
- Duplicate properties with details
- Recommended actions

### Step 4: Execute Import

After reviewing the duplicate report, run the import script:

```bash
cd /home/ubuntu/property-showcase
node import-with-images.mjs
```

The script will:
1. ✅ Validate CSV format
2. ✅ Check for duplicates
3. ✅ Process and copy images
4. ✅ Insert new properties into database
5. ✅ Generate import summary report

### Step 5: Verify Import

After import completes, verify the results:

1. Check the import summary report
2. Visit the website and browse properties
3. Verify images display correctly
4. Check property details are accurate

---

## Example CSV Template

Here's a minimal example CSV with required fields:

```csv
listing_id,address,street_address,unit,neighborhood,borough,zip_code,price,bedrooms,bathrooms,square_feet,status,listing_type,property_type,description
12345678,"123 Main St #4B","123 Main St","4B","Park Slope","Brooklyn","11215",3500,2,1,850,available,rental,apartment,"Beautiful 2BR apartment in Park Slope"
12345679,"456 Oak Ave","456 Oak Ave","","Williamsburg","Brooklyn","11211",5000,3,2,1200,available,rental,townhouse,"Spacious 3BR townhouse with backyard"
```

---

## Troubleshooting

### Common Issues

**Issue: Images not appearing**
- Verify listing IDs in CSV match folder names exactly
- Check image file formats (JPG, PNG, WEBP only)
- Ensure images are under 10MB each

**Issue: Duplicate detection not working**
- Verify addresses are formatted consistently
- Check for extra spaces or special characters
- Ensure street_address and unit fields are separated correctly

**Issue: Import fails with validation error**
- Review CSV for missing required columns
- Check for invalid characters in data
- Verify JSON fields are properly formatted

**Issue: Wrong neighborhood assignment**
- Neighborhood names must match exactly (case-sensitive)
- Check `/upload/neighborhoods-list.txt` for valid names
- Use proper capitalization (e.g., "Park Slope" not "park slope")

### Getting Help

If you encounter issues during import:

1. Check the error log: `/home/ubuntu/property-showcase/import-errors.log`
2. Review the duplicate report: `/home/ubuntu/property-showcase/duplicate-report.txt`
3. Contact support with the error message and CSV sample

---

## Advanced Options

### Custom Field Mapping

If your CSV uses different column names, you can create a mapping file:

```json
{
  "your_column_name": "system_field_name",
  "prop_address": "address",
  "monthly_rent": "price"
}
```

Save as `/upload/field-mapping.json` and the import script will use it.

### Batch Processing

For large imports (500+ properties), the script automatically batches inserts to prevent timeout errors. Progress is displayed in real-time.

### Image Optimization

Images are automatically optimized during import:
- Converted to WebP format (80% smaller than JPG)
- Resized to max 1920px width (maintains aspect ratio)
- Compressed with 85% quality setting

---

## Summary Checklist

Before running the import, ensure you have:

- [ ] CSV file with all required columns
- [ ] Image folders named by listing ID
- [ ] Images in supported formats (JPG, PNG, WEBP)
- [ ] Reviewed duplicate detection report
- [ ] Verified neighborhood names match existing data
- [ ] Backed up existing database (recommended)
- [ ] Tested with small sample first (5-10 properties)

---

**Document Version:** 1.0  
**Last Updated:** November 14, 2025  
**Author:** Manus AI
