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
export async function getCanvaProfile(accessToken: string) {
  return canvaApiRequest('/users/me/profile', accessToken);
}

/**
 * Create design with autofill
 */
export async function createDesignWithAutofill(
  accessToken: string,
  templateId: string,
  data: Record<string, any>
) {
  return canvaApiRequest('/designs', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      design_type: 'autofill',
      asset_id: templateId,
      data,
    }),
  });
}

/**
 * Upload asset to Canva
 */
export async function uploadAsset(
  accessToken: string,
  assetUrl: string,
  name: string
) {
  return canvaApiRequest('/assets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      type: 'image',
      url: assetUrl,
      name,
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
