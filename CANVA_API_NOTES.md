# Canva API Implementation Notes

## Phase 1: Image Upload & Design Creation (Current)

### Available APIs

#### 1. Create Design API
- **Endpoint**: `POST https://api.canva.com/rest/v1/designs`
- **Scope Required**: `design:content:write`
- **Rate Limit**: 20 requests per minute per user
- **Key Features**:
  - Create blank designs with preset types (doc, whiteboard, presentation)
  - Can provide `asset_id` to insert an image asset into the design
  - Returns design ID and edit URL
  - Blank designs auto-delete after 7 days if not edited

#### 2. Asset Upload API
- **Endpoint**: `POST https://api.canva.com/rest/v1/assets/upload`
- **Scopes Required**: `asset:write`, `asset:read`
- **Process**:
  1. Upload image to Canva
  2. Receive `asset_id`
  3. Use `asset_id` in design creation

#### 3. List Folder Items API
- **Endpoint**: `GET https://api.canva.com/rest/v1/folders/{folder_id}/items`
- **Purpose**: List assets in user's projects folder

### Implementation Plan

**Step 1**: Upload property images to Canva
```typescript
// Upload each property image
const uploadedAssets = await Promise.all(
  property.images.map(img => canvaClient.uploadAsset(img.url))
);
```

**Step 2**: Create design with first image
```typescript
const design = await canvaClient.createDesign({
  design_type: { type: 'preset', name: 'presentation' },
  asset_id: uploadedAssets[0].id,
  title: `${property.address} - Marketing Material`
});
```

**Step 3**: Return edit URL to user
```typescript
return {
  designUrl: design.urls.edit_url,
  designId: design.id,
  uploadedImages: uploadedAssets.length
};
```

### Limitations
- Can only insert ONE image via `asset_id` parameter during design creation
- Additional images must be added manually by user in Canva editor
- No text auto-population (requires Autofill API)
- No template selection (requires Brand Templates + Autofill API)

---

## Phase 2: Autofill API (After Approval)

### Requirements
- **Registration**: Must register for Autofill API access in Canva Developer Portal
- **Approval Time**: Typically 3-5 business days
- **Account Type**: User must have Canva Enterprise subscription (Pro/Teams works for development)

### Autofill API Workflow

#### 1. Create Brand Template in Canva
- Design template with placeholders
- Use "Data autofill" app to define data fields
- Publish as Brand Template
- Note the template ID from URL

#### 2. Query Template Dataset
```bash
GET /brand-templates/{TEMPLATE-ID}/dataset
```
Returns available fields and their types (text, image)

#### 3. Create Autofill Job
```bash
POST /autofills
{
  "brand_template_id": "{TEMPLATE-ID}",
  "data": {
    "PROPERTY_ADDRESS": { "type": "text", "text": "109 Gold Street" },
    "PRICE": { "type": "text", "text": "$2,950/mo" },
    "IMAGE_1": { "type": "image", "asset_id": "{ASSET-ID}" }
  }
}
```

#### 4. Poll Job Status
```bash
GET /autofills/{JOB-ID}
```
Returns design URL when complete

### Benefits of Autofill API
- ✅ Auto-populate ALL text fields
- ✅ Insert MULTIPLE images
- ✅ Use branded templates
- ✅ Consistent design output
- ✅ True one-click automation

---

## Current OAuth Scopes
Already configured in integration:
- ✅ `asset:read`
- ✅ `asset:write`
- ✅ `design:content:read`
- ✅ `design:content:write`
- ✅ `design:meta:read`
- ✅ `brandtemplate:content:read`
- ✅ `brandtemplate:meta:read`

All required scopes are already approved!

---

## Next Steps

### Immediate (Phase 1)
1. Implement asset upload endpoint
2. Upload property images to Canva
3. Create design with first image
4. Return edit URL for manual editing

### After Autofill API Approval (Phase 2)
1. Create property marketing Brand Templates in Canva
2. Define data fields (address, price, beds, baths, images)
3. Implement autofill job creation
4. Add template selection UI
5. Full automation with one-click design generation
