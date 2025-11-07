# Canva Integration Documentation

## Overview

The Canva integration allows you to create professional marketing materials for your properties using Canva's design platform. This integration uses OAuth 2.0 with PKCE (Proof Key for Code Exchange) for secure authentication.

## Features

### What You Can Do

1. **Access Your Templates**: Use your existing Canva templates and brand kits
2. **Auto-Populate Property Data**: Automatically insert property photos, prices, and details into designs
3. **Create Multiple Formats**: Generate Instagram posts, Facebook ads, email headers, and flyers
4. **Edit in Canva**: Fine-tune designs in Canva's editor before exporting
5. **Export Ready-to-Use**: Download designs as images for social media or HTML for emails

## Technical Implementation

### Authentication Flow

The integration uses OAuth 2.0 with PKCE for enhanced security:

1. **User Initiates Connection**: Admin clicks "Connect to Canva" in the admin panel
2. **Authorization Request**: System generates PKCE code challenge and redirects to Canva
3. **User Authorization**: User logs into Canva and authorizes the application
4. **Callback**: Canva redirects back with authorization code
5. **Token Exchange**: System exchanges code for access and refresh tokens using PKCE verifier
6. **Token Storage**: Tokens are securely stored in the database

### OAuth Configuration

- **Client ID**: `OC-AZpfdMchLqS5`
- **Client Secret**: Stored in `CANVA_CLIENT_SECRET` environment variable
- **Redirect URI**: `https://3000-iwskmce9ljt065fj2sciy-34733604.manusvm.computer/api/canva/callback`
- **Scopes**:
  - `asset:read` - Read assets from Canva
  - `asset:write` - Upload assets to Canva
  - `design:content:read` - Read design content
  - `design:content:write` - Modify design content
  - `design:meta:read` - Read design metadata
  - `brandtemplate:content:read` - Read brand template content
  - `brandtemplate:meta:read` - Read brand template metadata
  - `profile:read` - Read user profile information

### Database Schema

The `users` table has been extended with Canva token fields:

```typescript
canvaAccessToken: varchar("canvaAccessToken", { length: 512 }),
canvaRefreshToken: varchar("canvaRefreshToken", { length: 512 }),
canvaTokenExpiry: timestamp("canvaTokenExpiry"),
```

### API Endpoints

#### GET `/api/canva/auth`
Initiates the OAuth flow by generating authorization URL with PKCE challenge.

**Authentication**: Required (admin only)

**Response**:
```json
{
  "authUrl": "https://www.canva.com/api/oauth/authorize?..."
}
```

#### GET `/api/canva/callback`
OAuth callback endpoint that receives authorization code and exchanges it for tokens.

**Query Parameters**:
- `code`: Authorization code from Canva
- `state`: State parameter for CSRF protection

**Response**: Redirects to `/admin/canva?success=true` or `/admin/canva?error=true`

#### GET `/api/canva/status`
Checks the current Canva connection status for the authenticated user.

**Authentication**: Required

**Response**:
```json
{
  "connected": true,
  "tokenExpiry": "2024-01-01T00:00:00.000Z"
}
```

#### POST `/api/canva/disconnect`
Disconnects Canva account by removing tokens from database.

**Authentication**: Required

**Response**:
```json
{
  "success": true
}
```

## File Structure

### Backend Files

- **`server/canva-oauth.ts`**: Express router handling OAuth flow and token management
- **`server/_core/canva.ts`**: Canva API client with OAuth utilities
- **`server/_core/env.ts`**: Environment configuration including Canva credentials
- **`drizzle/schema.ts`**: Database schema with Canva token fields

### Frontend Files

- **`client/src/pages/AdminCanva.tsx`**: Admin interface for managing Canva connection
- **`client/src/App.tsx`**: Route registration for `/admin/canva`
- **`client/src/pages/Admin.tsx`**: Dashboard with Canva integration card

## Usage Instructions

### For Administrators

1. **Navigate to Admin Panel**: Go to `/admin` and log in
2. **Access Canva Integration**: Click on "Canva Integration" card
3. **Connect Account**: Click "Connect to Canva" button
4. **Authorize**: Log into Canva and authorize the application
5. **Start Creating**: Once connected, you can create marketing materials

### Connection Status

The admin panel shows:
- **Connected**: Green badge with connection status
- **Token Expiry**: When the access token will expire
- **Actions**: Disconnect or create marketing materials

## Security Features

### PKCE (Proof Key for Code Exchange)

The integration implements PKCE to prevent authorization code interception attacks:

1. **Code Verifier**: Random 43-character string generated for each auth flow
2. **Code Challenge**: SHA-256 hash of the code verifier
3. **State Parameter**: Random string for CSRF protection
4. **Temporary Storage**: PKCE verifiers stored in memory with state as key

### Token Management

- **Access Tokens**: Short-lived tokens for API requests
- **Refresh Tokens**: Long-lived tokens for obtaining new access tokens
- **Secure Storage**: Tokens stored in database, never exposed to frontend
- **Expiry Tracking**: Token expiry timestamps stored for refresh logic

## Design Creation Workflow

### Current Implementation (Phase 1)

The system now includes a complete property-to-design workflow:

1. **Property Selection Interface** ✅
   - Browse all 338 properties in a searchable grid
   - Filter by address, neighborhood, or borough
   - View property images, price, and details

2. **Design Creation** ✅
   - Click "Create Design" on any property
   - System retrieves property data (images, price, address, features)
   - Opens Canva in a new tab for design creation
   - Property data is ready for manual insertion

3. **Workflow Steps** ✅
   ```
   1. Navigate to /admin/canva/create
   2. Search and select a property
   3. Click "Create Design"
   4. System opens Canva with property data
   5. Choose a template in Canva
   6. Manually add property details and images
   7. Customize and export
   ```

### Future Enhancements (Phase 2)

Upcoming features for full automation:

1. **Canva Autofill API Integration**: Automatically populate templates with property data
2. **Template Library**: Pre-configured templates for different marketing formats
3. **Batch Creation**: Create multiple designs at once
4. **Direct Export**: Download designs without leaving the application
5. **Social Media Integration**: Share directly to Instagram, Facebook, etc.

## Troubleshooting

### Common Issues

**Issue**: "Failed to connect to Canva"
- **Solution**: Check that you're logged in as admin and try again

**Issue**: OAuth callback fails
- **Solution**: Verify redirect URI matches Canva app configuration

**Issue**: Tokens expired
- **Solution**: Disconnect and reconnect to refresh tokens

### Environment Variables

Ensure these environment variables are set:

```bash
CANVA_CLIENT_ID=OC-AZpfdMchLqS5
CANVA_CLIENT_SECRET=<your-client-secret>
```

## API Reference

### Canva API Client

Location: `server/_core/canva.ts`

#### `generatePKCE()`
Generates PKCE code verifier and challenge for OAuth flow.

**Returns**:
```typescript
{
  codeVerifier: string;
  codeChallenge: string;
}
```

#### `getCanvaAuthUrl(codeChallenge, state, redirectUri)`
Constructs Canva authorization URL with required parameters.

**Parameters**:
- `codeChallenge`: PKCE code challenge
- `state`: CSRF protection state
- `redirectUri`: OAuth callback URL

**Returns**: Authorization URL string

#### `exchangeCodeForToken(code, codeVerifier, redirectUri)`
Exchanges authorization code for access and refresh tokens.

**Parameters**:
- `code`: Authorization code from Canva
- `codeVerifier`: PKCE code verifier
- `redirectUri`: OAuth callback URL

**Returns**:
```typescript
{
  access_token: string;
  refresh_token: string;
  expires_in: number;
}
```

## Support

For issues with the Canva integration:
1. Check the server logs for error messages
2. Verify environment variables are set correctly
3. Ensure redirect URI matches Canva app configuration
4. Contact Canva support for API-related issues

## Changelog

### Version 1.1.0 (Current)
- ✅ OAuth 2.0 with PKCE authentication
- ✅ Admin connection management interface
- ✅ Token storage and status checking
- ✅ Secure credential management
- ✅ Property selection interface with search
- ✅ Design creation workflow with Canva redirect
- ✅ tRPC procedures for design operations
- ✅ Property data retrieval for designs
- ⏳ Canva Autofill API integration (coming next)

### Version 1.0.0
- Initial OAuth implementation
- Basic connection management
