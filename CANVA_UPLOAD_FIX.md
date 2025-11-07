# Canva Asset Upload API - Correct Implementation

## Key Findings

Canva uses **asynchronous job-based uploads**, NOT direct multipart/form-data uploads.

### Correct API Endpoint

```
POST https://api.canva.com/rest/v1/asset-uploads
```

### Required Headers

1. **Authorization**: `Bearer {access_token}`
2. **Content-Type**: `application/octet-stream` (NOT multipart/form-data)
3. **Asset-Upload-Metadata**: JSON metadata encoded as base64

### Asset-Upload-Metadata Format

```json
{
  "name_base64": "Base64EncodedFileName"
}
```

Example: For "My Awesome Upload 🚀", encode to base64: `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`

### Request Body

Binary data of the file (application/octet-stream), NOT FormData.

### Example cURL

```bash
curl --request POST 'https://api.canva.com/rest/v1/asset-uploads' \
  --header 'Authorization: Bearer {token}' \
  --header 'Content-Type: application/octet-stream' \
  --header 'Asset-Upload-Metadata: { "name_base64": "TXkgQXdlc29tZSBVcGxvYWQg8J+agA==" }' \
  --data-binary '@/path/to/file'
```

### Response Format

The API returns a job object:

```json
{
  "job": {
    "id": "e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8",
    "status": "in_progress"  // or "success" or "failed"
  }
}
```

### Workflow

1. **Create upload job** - POST to `/v1/asset-uploads` with binary data
2. **Get job status** - GET `/v1/asset-uploads/{job_id}` to check progress
3. **Retrieve asset ID** - Once status is "success", extract `asset.id` from response

## Implementation Fix Needed

Current implementation uses:
- ❌ FormData with multipart/form-data
- ❌ Synchronous upload expectation

Should use:
- ✅ Binary data with application/octet-stream
- ✅ Asynchronous job polling
- ✅ Base64-encoded metadata header

## Alternative: Upload from URL

Canva also supports uploading assets from URLs:

```
POST https://api.canva.com/rest/v1/asset-uploads/url
```

This might be simpler since our property images are already hosted!

```json
{
  "url": "https://example.com/image.jpg",
  "name": "Property Image"
}
```

This also returns an async job that needs to be polled.
