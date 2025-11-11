# Canva Integration Testing Guide

## Current Status

### ✅ Completed
- OAuth 2.0 authentication with PKCE security
- Admin dashboard integration
- Property selection interface (338 properties)
- Canva API client with correct async job-based uploads
- Database schema for token storage
- Environment configuration (CANVA_CLIENT_SECRET)

### ⚠️ Needs Testing
- Frontend button click handler (automated browser limitations)
- Image upload workflow with real property data
- Design creation and Canva redirect

## How to Test

### 1. Access the Admin Interface

```
https://3000-iwskmce9ljt065fj2sciy-34733604.manusvm.computer/admin
```

### 2. Navigate to Canva Integration

Click "Canva Integration" card or go to:
```
https://3000-iwskmce9ljt065fj2sciy-34733604.manusvm.computer/admin/canva
```

### 3. Verify Connection Status

You should see:
- ✅ "Connected and ready to use"
- Token expiry date
- "Create Marketing Material" button

### 4. Test Design Creation

1. Click "Create Marketing Material"
2. You'll see 338 properties with search
3. Click "Create Design" on any property
4. Expected behavior:
   - Button shows "Creating..." with spinner
   - Backend uploads property images to Canva (async jobs)
   - Creates a new Canva design
   - Opens Canva in new tab with design ready to edit

### 5. Check Server Logs

If there are issues, check the browser console (F12) and look for:
- `[AdminCanvaCreate] handlePropertySelect called`
- `[AdminCanvaCreate] Calling createDesignMutation`
- Any error messages

Server logs will show:
- `[Canva] Starting asset upload job from URL`
- `[Canva] Upload job created: {job_id}`
- `[Canva] Upload job in progress`
- `[Canva] Asset uploaded successfully`

## API Endpoints

### Canva OAuth
- `GET /api/canva/auth` - Start OAuth flow
- `GET /api/canva/callback` - OAuth callback
- `GET /api/canva/status` - Check connection status
- `POST /api/canva/disconnect` - Disconnect account

### tRPC Procedures
- `trpc.canva.createDesign.mutate({ propertyId })` - Create design from property

## Troubleshooting

### Button Click Not Working

**Check 1: Console Logging**
Open browser console (F12) and click button. You should see:
```
[AdminCanvaCreate] handlePropertySelect called with propertyId: 1
[AdminCanvaCreate] Calling createDesignMutation...
```

If you don't see these, the click handler isn't firing.

**Check 2: tRPC Client**
Verify tRPC is initialized by running in console:
```javascript
window.__TRPC_CLIENT__
```

**Check 3: Network Tab**
Open Network tab (F12) and click button. Look for:
- POST request to `/api/trpc/canva.createDesign`
- Status code and response

### Image Upload Failing

**Common Issues:**
1. **Image URLs not accessible** - Property images must be publicly accessible
2. **Canva API rate limits** - 30 requests per minute
3. **Job timeout** - Upload jobs timeout after 30 seconds

**Check Server Logs:**
```bash
# In sandbox terminal
cd /home/ubuntu/property-showcase
# Server logs are output to console
```

Look for:
```
[Canva] Starting asset upload job from URL: http://localhost:3000/images/...
[Canva] Upload job created: {job_id}
[Canva] Upload job in progress (attempt 1/15)
```

### Design Creation Failing

**Possible Causes:**
1. No images uploaded successfully
2. Canva API error
3. Invalid access token (expired/revoked)

**Solution:**
1. Check Canva connection status
2. Reconnect if needed
3. Try with a different property

## Next Steps

### Phase 2: Autofill API (After Approval)

Once you register for and receive Autofill API access:

1. **Create Brand Templates in Canva**
   - Add text placeholders: `{property_address}`, `{price}`, `{beds}`, `{baths}`
   - Add image placeholders: `{image_1}`, `{image_2}`, etc.

2. **Update Code to Use Autofill**
   - List brand templates
   - Map property data to template fields
   - Create designs with auto-populated data

3. **Benefits**
   - One-click marketing material generation
   - Consistent branding across all properties
   - No manual data entry required

## API Documentation

### Canva Connect APIs
- [Assets API](https://www.canva.dev/docs/connect/api-reference/assets/)
- [Designs API](https://www.canva.dev/docs/connect/api-reference/designs/)
- [Autofill Guide](https://www.canva.dev/docs/connect/autofill-guide/)

### Registration
- [Autofill API Access](https://www.canva.com/developers/integrations/connect-api/OC-AZpfdMchLqS5/scopes)

## Support

If you encounter issues:

1. **Check browser console** for frontend errors
2. **Check server logs** for backend errors
3. **Verify Canva connection** in admin interface
4. **Test with different property** to isolate issues
5. **Check Canva API status** at https://status.canva.com

## File Locations

- **Frontend**: `client/src/pages/AdminCanvaCreate.tsx`
- **Backend Router**: `server/routers/canva.ts`
- **API Client**: `server/_core/canva.ts`
- **OAuth Routes**: `server/canva-oauth.ts`
- **Database Schema**: `drizzle/schema.ts` (canvaTokens table)
