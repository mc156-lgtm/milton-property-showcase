# Property Showcase Website - TODO

## Phase 1: Database Schema & Setup
- [x] Create properties table with all fields
- [x] Create buildings table
- [x] Create neighborhoods table
- [x] Create blog posts table
- [x] Push database schema

## Phase 2: Backend API & Integrations
- [x] Setup agent branding configuration
- [x] Create property CRUD procedures
- [ ] Create IDX Broker integration
- [x] Create OpenAI content generation procedures
- [ ] Create email template generation
- [x] Create mortgage rates API integration
- [x] Setup admin authentication middleware

## Phase 3: Images & Assets
- [x] Extract property images from tar.gz (2393 images)
- [x] Copy images to public folder
- [x] Update image paths in database

## Phase 4: Frontend Pages - Public
- [x] Home page with hero and featured properties
- [x] Properties listing page with filters
- [x] Property detail page
- [ ] Buildings listing page
- [ ] Building detail page
- [ ] Neighborhoods listing page
- [ ] Neighborhood detail page
- [ ] Map page with property markers
- [ ] Virtual tours page
- [ ] Videos page
- [ ] Blog listing page
- [ ] Blog post detail page
- [x] About page
- [x] Contact page with Calendly
- [ ] Buy page
- [ ] Sell page
- [ ] Broker fees page

## Phase 4: Frontend Components
- [x] Navigation with compliance links
- [x] Footer with social media and affiliations
- [x] Property card component
- [ ] Property filters component
- [ ] Property map component
- [ ] Social media cards
- [ ] Compliance modals

## Phase 5: Admin System
- [x] Admin dashboard with stats
- [x] Admin properties management
- [ ] AI content generator page
- [ ] Email newsletter template generator
- [ ] IDX sync interface

## Phase 6: Data Import & Testing
- [x] Import sample properties (3 featured properties added)
- [x] Import all 338 properties from CSV (259 with images, 255 featured)
- [ ] Import neighborhood data
- [ ] Import building data
- [ ] Test all public pages
- [ ] Test admin functionality
- [ ] Test AI content generation
- [ ] Test IDX sync
- [ ] Mobile responsiveness check

## Phase 7: Final Polish
- [ ] Add RENTED banners to properties
- [ ] Optimize images
- [ ] SEO meta tags
- [ ] Accessibility improvements
- [ ] Create checkpoint for deployment

## Phase 8: Content Cleanup & Branding
- [x] Clean property descriptions (removed <br> tags and KW codes from 184 properties)
- [x] Extract and integrate logos and headshot
- [x] Update website logo in header/footer
- [x] Add headshot to About page
- [x] Add affiliation logos to footer (Equal Housing, Realtor, REBNY)
- [x] Build AI content generator admin page
- [ ] Test AI description generation

## Phase 9: Neighborhood System & Historical Data
- [x] Mark all 338 imported properties as rented (historical data)
- [x] Import neighborhood profiles data (29 neighborhoods)
- [x] Link properties to neighborhoods in database
- [x] Build Neighborhoods listing page
- [x] Build Neighborhood detail pages with auto-populated properties
- [x] Add market data and statistics to neighborhood pages
- [x] Test neighborhood → property relationships

## Phase 10: Blog System
- [x] Add blog router procedures (list, getBySlug, create, update, delete)
- [x] Build Blog listing page with categories and search
- [x] Build Blog post detail page with SEO
- [x] Build Admin blog management page (create/edit/delete)
- [ ] Add featured blog posts section to homepage
- [x] Create sample blog posts for demonstration (3 posts)

## Phase 11: Canva Integration for Marketing Materials
- [x] Create OAuth 2.0 authentication flow with PKCE
- [x] Build Canva API client wrapper
- [x] Create backend endpoints for Canva operations (/auth, /callback, /status, /disconnect)
- [x] Build admin interface for connecting Canva account
- [x] Fix environment variable configuration (CANVA_CLIENT_SECRET)
- [x] Implement HTTPS redirect URI handling
- [x] Add Canva integration card to admin dashboard
- [x] Test OAuth flow (successfully redirects to Canva authorization)
- [ ] Create property-to-design automation (autofill API)
- [ ] Add template selection interface
- [ ] Implement design creation with property data
- [ ] Add design export functionality
- [ ] Test complete workflow with real property

## Phase 12: Canva Design Creation Workflow
- [x] Create /admin/canva/create page for property selection
- [x] Build property grid with search and filters
- [x] Implement Canva design creation API calls
- [x] Build tRPC procedures for design creation
- [x] Add Canva router to main routers
- [x] Integrate design creation with property selection
- [x] Add loading states and error handling
- [x] Open Canva in new tab for design editing
- [x] Test complete property-to-design workflow with real property

## Phase 13: Canva Integration - Phase 1 (Image Upload)
- [x] Implement asset upload API endpoint using URL-based async jobs
- [x] Fix Canva API endpoint (use /url-asset-uploads not /asset-uploads/url)
- [x] Implement async job polling for upload completion (30 second timeout)
- [x] Upload property images to Canva from URLs
- [x] Create design API integration
- [x] Add images to design programmatically
- [x] Return design edit URL
- [x] Fix image URL conversion (relative to absolute paths)
- [x] Frontend integration with tRPC mutation
- [x] Add loading states and user feedback
- [x] Test image upload workflow with real property
- [x] Add error handling for upload failures

## Phase 14: Canva Integration - Phase 2 (Autofill API - After Approval)
- [ ] Register for Autofill API access in Canva Developer Portal
- [ ] Wait for Canva approval (typically 3-5 days)
- [ ] Implement brand template listing endpoint
- [ ] Build template selection UI
- [ ] Implement autofill design creation
- [ ] Map property data to template fields
- [ ] Test with real Brand Template
- [ ] Document template creation guide

## Phase 15: Property Data Re-Import with Complete Field Mapping
- [x] Read property field mapping document
- [x] Create comprehensive import script with all CSV field mappings
- [x] Map bedrooms, bathrooms, square feet, room count, year built, days on market
- [x] Map amenities, features, transit stations, rental history
- [x] Import 289 properties successfully from properties.json
- [x] Images already stored locally (provided earlier)
- [x] Update property listing views to display bedrooms/bathrooms/sqft
- [x] Update property detail views with all new sections
- [x] Add Property Details section (year built, days on market, room count)
- [x] Add Nearby Transit section (stations, routes, distances)
- [x] Add Rental History section (price history, status changes)
- [x] Test complete data import and verify all fields populated
- [x] Verified all sections display correctly on property detail pages

## Phase 16: Fix tRPC Query Errors
- [x] Fix properties.getBySlug to throw NOT_FOUND error instead of returning undefined
- [x] Update PropertyDetail page to handle 404 errors gracefully
- [x] Add error message and back button to 404 state
- [x] Test with non-existent property slug
- [x] Verified error handling works correctly

## Phase 17: Google Maps Integration
- [x] Add map to property detail page showing property location
- [x] Display nearby transit stations on map with markers
- [x] Add nearby places search (restaurants, parks, schools, grocery stores)
- [x] Verified map loads with property marker, transit stations, and POI
- [x] Create map view component for properties listing page
- [x] Add toggle between grid view and map view (Grid/Map buttons)
- [x] Implement interactive property markers with info windows
- [x] Add automatic marker clustering for 289 properties
- [x] Auto-fit bounds to show all properties on map
- [x] Test map functionality - all features working perfectly
- [x] Geocoded all 289 properties with latitude/longitude coordinates

## Phase 18: Fix Google Maps and Property Slug Errors
- [x] Fix PropertyDetail page to validate slug before querying (prevents empty string errors)
- [x] Fix Properties.tsx template literal syntax error in InfoWindow content
- [x] Restart dev server to clear cached Vite errors
- [ ] Investigate property slug mismatch for "31 Park Terrace West #D9" (address has # symbol)
- [ ] Fix Google Maps API being loaded multiple times on page (needs verification)
- [ ] Test complete workflow in browser
- [ ] Save checkpoint with fixes

## Phase 19: Improve Map Marker Visualization
- [ ] Add custom colored marker for main property (make it stand out)
- [ ] Add different marker styles for transit stations
- [ ] Add different marker styles for nearby places (restaurants, parks, etc.)
- [ ] Test on PropertyDetail page map
- [ ] Test on Properties listing map view
- [ ] Save checkpoint with improvements

## Phase 19: Improve Map Marker Visualization
- [x] Add house icon marker (🏠) for main property on PropertyDetail map
- [x] Add train icon markers (🚇) for transit stations
- [x] Add custom icons for nearby places (🍴 restaurants, 🌳 parks, 🛒 supermarkets, ☕ cafes)
- [x] Add house icon markers for properties on listing map view
- [x] Test marker visibility and styling in browser (HMR updated successfully)
- [x] Save checkpoint with improvements
