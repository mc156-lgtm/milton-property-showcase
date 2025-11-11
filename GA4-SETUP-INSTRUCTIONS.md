# Google Analytics 4 Setup Instructions

## Overview

Your website now has **complete Google Analytics 4 (GA4) tracking** implemented across all conversion points. This document explains how to activate tracking and what events are being monitored.

---

## Step 1: Create Your GA4 Property

1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **Admin** (gear icon in bottom left)
3. Click **Create Property**
4. Enter property details:
   - **Property name**: Milton Coste Real Estate
   - **Time zone**: America/New_York (EST)
   - **Currency**: USD
5. Click **Next** and complete the setup wizard
6. After creation, click **Data Streams** → **Add stream** → **Web**
7. Enter your website URL (e.g., `https://yoursite.manus.space`)
8. Copy the **Measurement ID** (format: `G-XXXXXXXXXX`)

---

## Step 2: Add Measurement ID to Your Website

1. Open the **Management Dashboard** (right panel in Manus)
2. Go to **Settings** → **Secrets**
3. Click **Add Secret**
4. Enter:
   - **Key**: `VITE_GA4_MEASUREMENT_ID`
   - **Value**: Your Measurement ID (e.g., `G-XXXXXXXXXX`)
5. Click **Save**
6. The website will automatically reload with GA4 tracking active

---

## Step 3: Verify Tracking is Working

### Option A: Real-time Reports (Immediate)
1. In Google Analytics, go to **Reports** → **Realtime**
2. Open your website in a new tab
3. Navigate through a few pages
4. You should see your activity appear in the Realtime report within 30 seconds

### Option B: Debug View (Detailed)
1. Install the [GA Debugger Chrome Extension](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)
2. Open your website
3. Click the extension icon to enable debug mode
4. Open Chrome DevTools (F12) → **Console** tab
5. You'll see detailed GA4 event logs as you interact with the site

---

## Tracked Events

Your website automatically tracks the following conversion events:

### Page Views
- **Event**: `page_view`
- **Triggers**: Every page navigation
- **Parameters**: `page_path`, `page_title`

### Contact Actions
- **Event**: `contact_click`
- **Triggers**: "Schedule Consultation", "Get Started", "Contact" buttons
- **Parameters**: `source` (e.g., `buy_hero`, `sell_cta`, `rent_hero`)

- **Event**: `contact_form_submit`
- **Triggers**: Contact form submission
- **Parameters**: `name`, `email`, `has_phone`

### Phone & Email
- **Event**: `phone_click`
- **Triggers**: Phone number clicks
- **Parameters**: `source` (e.g., `contact_page`, `property_detail`)

- **Event**: `email_click`
- **Triggers**: Email link clicks
- **Parameters**: `source`, `property_id`, `property_address`

### Calendly Bookings
- **Event**: `calendly_click`
- **Triggers**: "Schedule Consultation" buttons
- **Parameters**: `source` (e.g., `home_hero`, `buy_cta`, `sell_hero`)

### PDF Downloads
- **Event**: `pdf_download`
- **Triggers**: Buyer Guide, Seller Prep Checklist downloads
- **Parameters**: `file` (e.g., `buyer_guide`, `seller_prep_checklist`), `source`

### Property Interactions
- **Event**: `property_click`
- **Triggers**: Property card clicks
- **Parameters**: `property_id`, `property_address`, `property_price`, `property_neighborhood`, `property_borough`

- **Event**: `property_view`
- **Triggers**: Property detail page loads
- **Parameters**: `property_id`, `property_address`, `property_price`, `property_neighborhood`, `property_borough`

- **Event**: `properties_click`
- **Triggers**: "View Properties" button clicks
- **Parameters**: `source` (e.g., `home_hero`, `rent_hero`)

### Navigation
- **Event**: `buy_page_click`
- **Triggers**: "Explore Buying Options" button
- **Parameters**: `source` (e.g., `rent_to_buy_section`)

### WhatsApp
- **Event**: `whatsapp_click`
- **Triggers**: WhatsApp button clicks
- **Parameters**: `source`, `property_id`, `property_address`

---

## Recommended GA4 Setup

### 1. Create Custom Conversions
In GA4, mark these events as **key conversions**:

1. Go to **Admin** → **Events**
2. Find these events and toggle **Mark as conversion**:
   - `contact_form_submit`
   - `phone_click`
   - `calendly_click`
   - `pdf_download`
   - `property_view`

### 2. Create Exploration Reports
Build custom reports to analyze:

- **Lead Sources**: Which pages generate the most contact form submissions?
- **Property Performance**: Which properties get the most views and clicks?
- **PDF Downloads**: Track lead magnet effectiveness
- **Calendly Funnel**: Track consultation booking rate

### 3. Set Up Audiences
Create audiences for remarketing:

- **Property Viewers**: Users who viewed 3+ properties
- **PDF Downloaders**: Users who downloaded buyer/seller guides
- **Contact Form Abandoners**: Users who visited contact page but didn't submit

---

## Testing Checklist

After adding your Measurement ID, test these interactions:

- [ ] Navigate between pages (Home → Properties → About)
- [ ] Click a property card
- [ ] View a property detail page
- [ ] Click phone number
- [ ] Click "Schedule Consultation" button
- [ ] Download Buyer Guide PDF
- [ ] Download Seller Prep Checklist PDF
- [ ] Submit contact form
- [ ] Click "View Properties" button

All events should appear in **Realtime** reports within 30 seconds.

---

## Troubleshooting

### Events Not Showing Up?

1. **Check Measurement ID**: Go to Settings → Secrets and verify `VITE_GA4_MEASUREMENT_ID` is correct
2. **Clear Browser Cache**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. **Check Browser Console**: Open DevTools (F12) → Console tab, look for GA4 errors
4. **Verify gtag.js Loaded**: In DevTools Console, type `gtag` and press Enter. If it says "function", it's loaded correctly.

### Common Issues

- **"GA4 not defined"**: Measurement ID not set or incorrect format
- **Events delayed**: Normal - can take 24-48 hours to appear in standard reports (use Realtime for immediate verification)
- **Missing parameters**: Check browser console for JavaScript errors

---

## Next Steps

1. **Add Measurement ID** via Settings → Secrets
2. **Verify tracking** in GA4 Realtime reports
3. **Mark key events as conversions** in GA4 Admin
4. **Create custom reports** to analyze lead sources
5. **Set up audiences** for remarketing campaigns

---

## Support

If you need help with GA4 setup:
- [GA4 Help Center](https://support.google.com/analytics/answer/9304153)
- [GA4 Setup Assistant](https://support.google.com/analytics/answer/9744165)

Your tracking infrastructure is complete and ready to capture all conversion data once you add your Measurement ID! 🎉
