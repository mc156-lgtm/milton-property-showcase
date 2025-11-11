import { Router } from 'express';
import { exchangeCodeForToken, generatePKCE, getCanvaAuthUrl } from './_core/canva';
import { getDb } from './db';
import { eq } from 'drizzle-orm';
import { users } from '../drizzle/schema';
import { sdk } from './_core/sdk';

const router = Router();

// Store PKCE verifiers temporarily (in production, use Redis or database)
const pkceStore = new Map<string, { codeVerifier: string; userId: number }>();

/**
 * Initiate Canva OAuth flow
 * GET /api/canva/auth
 */
router.get('/auth', async (req, res) => {
  try {
    // Authenticate user
    const user = await sdk.authenticateRequest(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = user.id;

    // Generate PKCE
    const { codeVerifier, codeChallenge } = generatePKCE();
    const state = Math.random().toString(36).substring(7);

    // Store code verifier with state
    pkceStore.set(state, { codeVerifier, userId });

    // Redirect URL - use HTTPS for external access
    const protocol = req.get('x-forwarded-proto') || req.protocol;
    const redirectUri = `${protocol}://${req.get('host')}/api/canva/callback`;

    // Get authorization URL
    const authUrl = getCanvaAuthUrl(codeChallenge, state, redirectUri);

    res.json({ authUrl });
  } catch (error) {
    console.error('Canva auth error:', error);
    res.status(500).json({ error: 'Failed to initiate Canva authentication' });
  }
});

/**
 * Canva OAuth callback
 * GET /api/canva/callback
 */
router.get('/callback', async (req, res) => {
  try {
    const { code, state } = req.query;

    if (!code || !state) {
      return res.status(400).send('Missing code or state');
    }

    // Retrieve PKCE verifier
    const stored = pkceStore.get(state as string);
    if (!stored) {
      return res.status(400).send('Invalid state');
    }

    const { codeVerifier, userId } = stored;
    pkceStore.delete(state as string);

    // Exchange code for token - use HTTPS for external access
    const protocol = req.get('x-forwarded-proto') || req.protocol;
    const redirectUri = `${protocol}://${req.get('host')}/api/canva/callback`;
    const tokens = await exchangeCodeForToken(code as string, codeVerifier, redirectUri);

    // Store tokens in database
    const db = await getDb();
    if (!db) {
      return res.status(500).send('Database not available');
    }

    await db
      .update(users)
      .set({
        canvaAccessToken: tokens.access_token,
        canvaRefreshToken: tokens.refresh_token,
        canvaTokenExpiry: new Date(Date.now() + tokens.expires_in * 1000),
      })
      .where(eq(users.id, userId));

    // Redirect back to admin panel
    res.redirect('/admin/canva?success=true');
  } catch (error) {
    console.error('Canva callback error:', error);
    res.redirect('/admin/canva?error=true');
  }
});

/**
 * Check Canva connection status
 * GET /api/canva/status
 */
router.get('/status', async (req, res) => {
  try {
    // Authenticate user
    const authenticatedUser = await sdk.authenticateRequest(req);
    if (!authenticatedUser) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = authenticatedUser.id;

    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: 'Database not available' });
    }

    const userResult = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    
    if (!userResult[0]) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isConnected = !!(userResult[0].canvaAccessToken && userResult[0].canvaRefreshToken);
    const tokenExpiry = userResult[0].canvaTokenExpiry;

    res.json({
      connected: isConnected,
      tokenExpiry: tokenExpiry?.toISOString(),
    });
  } catch (error) {
    console.error('Canva status error:', error);
    res.status(500).json({ error: 'Failed to check Canva status' });
  }
});

/**
 * Disconnect Canva
 * POST /api/canva/disconnect
 */
router.post('/disconnect', async (req, res) => {
  try {
    // Authenticate user
    const user = await sdk.authenticateRequest(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = user.id;

    const db = await getDb();
    if (!db) {
      return res.status(500).json({ error: 'Database not available' });
    }

    await db
      .update(users)
      .set({
        canvaAccessToken: null,
        canvaRefreshToken: null,
        canvaTokenExpiry: null,
      })
      .where(eq(users.id, userId));

    res.json({ success: true });
  } catch (error) {
    console.error('Canva disconnect error:', error);
    res.status(500).json({ error: 'Failed to disconnect Canva' });
  }
});

export default router;
