import crypto from 'crypto';
import { ENV } from './env';

/**
 * Canva Connect API client with OAuth 2.0 + PKCE authentication
 * 
 * Documentation: https://www.canva.dev/docs/connect/
 */

const CANVA_AUTH_URL = 'https://www.canva.com/api/oauth/authorize';
const CANVA_TOKEN_URL = 'https://api.canva.com/rest/v1/oauth/token';
const CANVA_API_BASE = 'https://api.canva.com/rest/v1';

interface CanvaTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
  scope: string;
}

/**
 * Generate PKCE code verifier and challenge
 */
export function generatePKCE() {
  // Generate random code_verifier (43-128 characters)
  const codeVerifier = crypto.randomBytes(32).toString('base64url');
  
  // Generate code_challenge (SHA-256 hash of code_verifier)
  const codeChallenge = crypto
    .createHash('sha256')
    .update(codeVerifier)
    .digest('base64url');
  
  return { codeVerifier, codeChallenge };
}

/**
 * Get Canva authorization URL
 */
export function getCanvaAuthUrl(codeChallenge: string, state: string, redirectUri: string) {
  const scopes = [
    'asset:read',
    'asset:write',
    'design:content:read',
    'design:content:write',
    'design:meta:read',
    'brandtemplate:content:read',
    'brandtemplate:meta:read',
    'profile:read',
  ].join(' ');

  const params = new URLSearchParams({
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    scope: scopes,
    response_type: 'code',
    client_id: ENV.canvaClientId,
    state,
    redirect_uri: redirectUri,
  });

  return `${CANVA_AUTH_URL}?${params.toString()}`;
}

/**
 * Exchange authorization code for access token
 */
export async function exchangeCodeForToken(
  code: string,
  codeVerifier: string,
  redirectUri: string
): Promise<CanvaTokenResponse> {
  const auth = Buffer.from(`${ENV.canvaClientId}:${ENV.canvaClientSecret}`).toString('base64');

  const response = await fetch(CANVA_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code_verifier: codeVerifier,
      code,
      redirect_uri: redirectUri,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to exchange code for token: ${error}`);
  }

  return response.json();
}

/**
 * Refresh access token
 */
export async function refreshAccessToken(refreshToken: string): Promise<CanvaTokenResponse> {
  const auth = Buffer.from(`${ENV.canvaClientId}:${ENV.canvaClientSecret}`).toString('base64');

  const response = await fetch(CANVA_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to refresh token: ${error}`);
  }

  return response.json();
}

/**
 * Make authenticated request to Canva API
 */
export async function canvaApiRequest(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
) {
  const url = `${CANVA_API_BASE}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Canva API error: ${error}`);
  }

  return response.json();
}

/**
 * Get user profile
 */
export async function getUserProfile(accessToken: string) {
  const response = await fetch(`${CANVA_API_BASE}/users/me/profile`, {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });
  
  if (!response.ok) {
    throw new Error(`Failed to get user profile: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Upload an asset to Canva from a URL (async job-based)
 */
export async function uploadAssetFromUrl(
  accessToken: string,
  imageUrl: string,
  fileName: string
): Promise<{ id: string; url: string }> {
  try {
    console.log('[Canva] Starting asset upload job from URL:', imageUrl);

    // Step 1: Create upload job from URL
    const uploadResponse = await fetch(`${CANVA_API_BASE}/url-asset-uploads`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: imageUrl,
        name: fileName,
      }),
    });

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      throw new Error(`Failed to create upload job: ${uploadResponse.statusText} - ${errorText}`);
    }

    const uploadResult = await uploadResponse.json();
    const jobId = uploadResult.job.id;
    console.log('[Canva] Upload job created:', jobId);

    // Step 2: Poll for job completion (max 30 seconds)
    const maxAttempts = 15; // 15 attempts * 2 seconds = 30 seconds
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      // Wait 2 seconds between polls
      await new Promise(resolve => setTimeout(resolve, 2000));

      const statusResponse = await fetch(`${CANVA_API_BASE}/url-asset-uploads/${jobId}`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!statusResponse.ok) {
        console.error('[Canva] Failed to check job status');
        continue;
      }

      const statusResult = await statusResponse.json();
      const status = statusResult.job.status;

      if (status === 'success') {
        console.log('[Canva] Asset uploaded successfully:', statusResult.job.asset.id);
        return {
          id: statusResult.job.asset.id,
          url: statusResult.job.asset.thumbnail?.url || '',
        };
      } else if (status === 'failed') {
        throw new Error(`Upload job failed: ${statusResult.job.error?.message || 'Unknown error'}`);
      }

      // Status is 'in_progress', continue polling
      console.log(`[Canva] Upload job in progress (attempt ${attempt + 1}/${maxAttempts})`);
    }

    throw new Error('Upload job timed out after 30 seconds');
  } catch (error) {
    console.error('[Canva] Asset upload failed:', error);
    throw error;
  }
}

/**
 * Create a new Canva design
 */
export async function createDesign(
  accessToken: string,
  title: string,
  assetId?: string
): Promise<{ id: string; editUrl: string; viewUrl: string }> {
  try {
    const body: any = {
      design_type: {
        type: 'preset',
        name: 'presentation', // 16:9 format, good for property marketing
      },
      title,
    };

    // Add first image if provided
    if (assetId) {
      body.asset_id = assetId;
    }

    const response = await fetch(`${CANVA_API_BASE}/designs`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create design: ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    return {
      id: data.design.id,
      editUrl: data.design.urls.edit_url,
      viewUrl: data.design.urls.view_url,
    };
  } catch (error) {
    console.error('[Canva] Design creation failed:', error);
    throw error;
  }
}

/**
 * Create design with autofill (requires Autofill API access)
 */
export async function createDesignWithAutofill(
  accessToken: string,
  templateId: string,
  data: Record<string, any>
) {
  return canvaApiRequest('/autofills', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      brand_template_id: templateId,
      data,
    }),
  });
}

/**
 * List brand templates
 */
export async function listBrandTemplates(accessToken: string) {
  return canvaApiRequest('/brand-templates', accessToken);
}

/**
 * Export design
 */
export async function exportDesign(
  accessToken: string,
  designId: string,
  format: 'png' | 'jpg' | 'pdf' = 'png'
) {
  return canvaApiRequest(`/designs/${designId}/export`, accessToken, {
    method: 'POST',
    body: JSON.stringify({ format }),
  });
}
