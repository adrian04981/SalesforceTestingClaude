import axios from 'axios'
import { VercelRequest, VercelResponse } from '@vercel/node'

interface TokenRequest {
  code: string
}

interface TokenResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token?: string
}

/**
 * POST /api/oauth/token
 * Intercambia código OAuth por access_token
 * Mantiene el client_secret seguro en el backend
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { code } = req.body as TokenRequest

    if (!code) {
      return res.status(400).json({ error: 'Code is required' })
    }

    const clientId = process.env.VITE_SALESFORCE_CLIENT_ID
    const clientSecret = process.env.SALESFORCE_CLIENT_SECRET
    const instanceUrl = process.env.VITE_SALESFORCE_INSTANCE_URL
    const redirectUri = process.env.VITE_SALESFORCE_REDIRECT_URI

    if (!clientId || !clientSecret || !instanceUrl || !redirectUri) {
      console.error('Missing Salesforce configuration')
      return res.status(500).json({ error: 'Missing server configuration' })
    }

    // Intercambiar código por token
    const tokenUrl = `${instanceUrl}/services/oauth2/token`

    const response = await axios.post<TokenResponse>(
      tokenUrl,
      new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    )

    return res.status(200).json({
      access_token: response.data.access_token,
      token_type: response.data.token_type,
      expires_in: response.data.expires_in,
    })
  } catch (error) {
    console.error('Token exchange error:', error)

    if (axios.isAxiosError(error)) {
      return res.status(error.response?.status || 400).json({
        error: error.response?.data?.error || 'Token exchange failed',
        error_description: error.response?.data?.error_description,
      })
    }

    return res.status(500).json({ error: 'Internal server error' })
  }
}
