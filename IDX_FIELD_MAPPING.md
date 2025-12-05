# IDX Broker Field Mapping Documentation

## Current Field Mapping (IDX → Database → Display)

| IDX Broker Field | Database Field | Display Location | Notes |
|-----------------|----------------|------------------|-------|
| **Basic Info** |
| `idxID` / `listingID` / `mlsNum` | (used for matching) | Hidden | Property identifier |
| `address` | `buildingAddress` | Property Card, Detail Page | Street address |
| `address` + `city` | `address` | Property Card, Detail Page | Full address |
| `city` | `neighborhood` | Property Card, Detail Page, Filters | City/Neighborhood |
| `county` | `borough` | Property Detail | Borough/County |
| `zipcode` | `zipcode` | Property Detail | ZIP code |
| **Location** |
| `latitude` | `latitude` | Map Display | GPS coordinates |
| `longitude` | `longitude` | Map Display | GPS coordinates |
| **Pricing** |
| `listPrice` | `price` | Property Card, Detail Page, Filters | **✓ DISPLAYED** |
| **Property Details** |
| `bedrooms` | `bedrooms` | Property Card, Detail Page, Filters | **✓ DISPLAYED** |
| `totalBaths` | `bathrooms` | Property Card, Detail Page, Filters | **✓ DISPLAYED** |
| `sqFt` | `squareFeet` | Property Card, Detail Page | **✓ DISPLAYED** |
| `propType` | `propertyType` | Property Detail, Filters | Type (apartment, condo, etc.) |
| `propStatus` | `status` + `rented` | Property Card Badge | Active/Sold/Rented |
| **Media** |
| `image` (object) | `images` (JSON array) | Property Card, Detail Gallery | **✓ DISPLAYED** |
| `image[0]` | `localImage` | Property Card Thumbnail | **✓ DISPLAYED** |
| `virtualTourURL` | `videoUrl` | Property Detail | Virtual tour link |
| `matterportURL` | `matterportUrl` | Property Detail | 3D tour link |
| **Description** |
| `remarksConcat` | `description` | Property Detail Page | **✓ DISPLAYED** |
| **Additional Info** |
| `daysOnMarket` | `daysOnMarket` | Property Detail | Days listed |
| `yearBuilt` | `yearBuilt` | Property Detail | Construction year |
| `featured` | `featured` | Featured flag | Featured status |

---

## Fields NOT Currently Imported (Available in IDX Broker)

### High Priority - Should Add

| IDX Field | Suggested DB Field | Where to Display | Why Important |
|-----------|-------------------|------------------|---------------|
| `listingAgent` | `agentName` | Property Detail | Show listing agent |
| `listingOffice` | `officeName` | Property Detail | Show brokerage |
| `mlsNumber` | `mlsNumber` | Property Detail | MLS reference |
| `halfBaths` | `halfBathrooms` | Property Card, Detail | More accurate bath count |
| `parking` / `parkingSpaces` | `parking` | Property Detail, Filters | Important for NYC |
| `lotSizeArea` | `lotSize` | Property Detail | Land size |
| `hoaFees` / `maintenance` | `monthlyFees` | Property Card, Detail | **CRITICAL for NYC** |
| `taxes` / `taxAnnualAmount` | `annualTaxes` | Property Detail | Annual property taxes |
| `heating` | `heatingType` | Property Detail | Heating system |
| `cooling` | `coolingType` | Property Detail | AC type |
| `laundry` | `laundryType` | Property Detail | Laundry facilities |
| `pets` / `petsAllowed` | `petsAllowed` | Property Detail, Filters | Pet policy |
| `furnished` | `furnished` | Property Detail, Filters | Furnished status |
| `utilities` | `utilitiesIncluded` | Property Detail | What's included |
| `floorNumber` | `floor` | Property Card, Detail | Floor level |
| `totalFloors` | `buildingFloors` | Property Detail | Building height |
| `elevator` | `hasElevator` | Property Detail | Elevator access |
| `doorman` | `hasDoorman` | Property Detail | Doorman service |
| `concierge` | `hasConcierge` | Property Detail | Concierge service |
| `gym` / `fitness` | `hasGym` | Property Detail | Fitness center |
| `pool` | `hasPool` | Property Detail | Pool access |
| `storage` | `hasStorage` | Property Detail | Storage available |
| `terrace` / `balcony` | `hasOutdoorSpace` | Property Card, Detail | Outdoor space |
| `view` | `viewType` | Property Detail | View description |
| `exposure` | `exposure` | Property Detail | Sun exposure |
| `availableDate` | `availableDate` | Property Card, Detail | Move-in date |
| `leaseLength` | `leaseTerms` | Property Detail | Lease terms |
| `securityDeposit` | `securityDeposit` | Property Detail | Deposit amount |
| `brokerFee` | `brokerFee` | Property Detail | Fee info |

### Medium Priority

| IDX Field | Suggested DB Field | Where to Display |
|-----------|-------------------|------------------|
| `school` / `schoolDistrict` | `schoolDistrict` | Property Detail |
| `walkScore` | `walkScore` | Property Detail |
| `transitScore` | `transitScore` | Property Detail |
| `bikeScore` | `bikeScore` | Property Detail |
| `subdivision` | `subdivision` | Property Detail |
| `zoning` | `zoning` | Property Detail |
| `construction` | `constructionType` | Property Detail |
| `roof` | `roofType` | Property Detail |
| `foundation` | `foundationType` | Property Detail |
| `basement` | `hasBasement` | Property Detail |
| `attic` | `hasAttic` | Property Detail |
| `fireplace` | `fireplaceCount` | Property Detail |
| `waterfront` | `isWaterfront` | Property Detail |
| `gatedCommunity` | `isGated` | Property Detail |

---

## Recommended Database Schema Expansion

### Essential NYC Rental Fields
```sql
-- Add to properties table
monthlyFees INT NULL COMMENT 'HOA/Maintenance fees',
annualTaxes INT NULL COMMENT 'Annual property taxes',
petsAllowed TINYINT DEFAULT 0 COMMENT 'Pets allowed (0=no, 1=yes)',
furnished TINYINT DEFAULT 0 COMMENT 'Furnished (0=no, 1=yes)',
floor VARCHAR(10) NULL COMMENT 'Floor number',
buildingFloors INT NULL COMMENT 'Total floors in building',
hasElevator TINYINT DEFAULT 0,
hasDoorman TINYINT DEFAULT 0,
hasGym TINYINT DEFAULT 0,
hasOutdoorSpace TINYINT DEFAULT 0,
availableDate DATE NULL COMMENT 'Available move-in date',
brokerFee VARCHAR(100) NULL COMMENT 'Broker fee description',
mlsNumber VARCHAR(50) NULL COMMENT 'MLS listing number',
agentName VARCHAR(255) NULL,
officeName VARCHAR(255) NULL,
halfBathrooms VARCHAR(10) NULL,
parking VARCHAR(100) NULL,
laundryType VARCHAR(50) NULL,
heatingType VARCHAR(50) NULL,
coolingType VARCHAR(50) NULL,
viewType VARCHAR(100) NULL,
exposure VARCHAR(50) NULL COMMENT 'Sun exposure (N/S/E/W)',
```

---

## Display Recommendations

### Property Card (Thumbnail View)
**Currently Shows:**
- Image
- Address
- Price
- Bedrooms
- Bathrooms
- Square Feet

**Should Add:**
- Monthly Fees (if applicable)
- Available Date
- Floor Number
- Outdoor Space badge
- Pet-Friendly badge

### Property Detail Page
**Currently Shows:**
- All basic info
- Gallery
- Description
- Map

**Should Add Section:**
- **Building Features:** Elevator, Doorman, Gym, Storage
- **Unit Features:** Floor, Exposure, View, Outdoor Space
- **Financial:** Monthly Fees, Annual Taxes, Broker Fee, Security Deposit
- **Policies:** Pets, Furnished, Utilities Included
- **Availability:** Available Date, Lease Terms
- **MLS Info:** MLS Number, Listing Agent, Office

### Filters (Search/Browse)
**Currently Has:**
- Price range
- Bedrooms
- Bathrooms
- Neighborhood

**Should Add:**
- Pets Allowed
- Furnished
- Has Outdoor Space
- Has Doorman
- Has Gym
- Available Date range
- Max Monthly Fees

---

## Next Steps

1. **Review this mapping** - Tell me which fields you want to add
2. **Expand database schema** - Add new columns to properties table
3. **Update IDX sync** - Map new fields in idx-sync.ts
4. **Update UI components** - Add new fields to PropertyCard and PropertyDetail
5. **Add filters** - Update search/filter interface
6. **Test import** - Verify new fields sync correctly

**Which fields should I prioritize adding first?**
