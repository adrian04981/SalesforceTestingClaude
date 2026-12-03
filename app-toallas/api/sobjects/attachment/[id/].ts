import { VercelRequest, VercelResponse } from '@vercel/node'
import { createSalesforceClient } from '../../utils/salesforce'

/**
 * GET /api/sobjects/attachment/[id]
 * Obtiene el body (contenido) de un Attachment de Salesforce
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { id } = req.query

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Missing attachment ID' })
    }

    // Obtener token del header Authorization
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' })
    }

    const accessToken = authHeader.substring(7)

    const instanceUrl = process.env.VITE_SALESFORCE_INSTANCE_URL
    if (!instanceUrl) {
      console.error('Missing VITE_SALESFORCE_INSTANCE_URL')
      return res.status(500).json({ error: 'Server configuration error' })
    }

    // Crear cliente de Salesforce
    const sfClient = createSalesforceClient(accessToken, instanceUrl)

    // Obtener body del attachment
    const bodyBuffer = await sfClient.getAttachmentBody(id)

    // Enviar como binary
    res.setHeader('Content-Type', 'image/jpeg')
    res.setHeader('Content-Length', bodyBuffer.length)
    res.send(bodyBuffer)
  } catch (error) {
    console.error('Get Attachment error:', error)

    const message = error instanceof Error ? error.message : 'Failed to get attachment'

    if (message.includes('Unauthorized')) {
      return res.status(401).json({ error: message })
    }

    if (message.includes('Forbidden')) {
      return res.status(403).json({ error: message })
    }

    if (message.includes('not found') || message.includes('404')) {
      return res.status(404).json({ error: 'Attachment not found' })
    }

    return res.status(400).json({ error: message })
  }
}
