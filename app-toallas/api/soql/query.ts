import { VercelRequest, VercelResponse } from '@vercel/node'
import { createSalesforceClient } from '../utils/salesforce'

interface QueryRequest {
  query: string
}

/**
 * POST /api/soql/query
 * Ejecuta una query SOQL en Salesforce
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

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Obtener token del header Authorization
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' })
    }

    const accessToken = authHeader.substring(7)
    const { query } = req.body as QueryRequest

    if (!query) {
      return res.status(400).json({ error: 'Query is required' })
    }

    // Validar que sea una query SELECT (seguridad básica)
    if (!query.trim().toUpperCase().startsWith('SELECT')) {
      return res.status(400).json({ error: 'Only SELECT queries are allowed' })
    }

    const instanceUrl = process.env.VITE_SALESFORCE_INSTANCE_URL
    if (!instanceUrl) {
      console.error('Missing VITE_SALESFORCE_INSTANCE_URL')
      return res.status(500).json({ error: 'Server configuration error' })
    }

    // Crear cliente de Salesforce
    const sfClient = createSalesforceClient(accessToken, instanceUrl)

    // Ejecutar query
    const records = await sfClient.query(query)

    return res.status(200).json({
      totalSize: records.length,
      done: true,
      records,
    })
  } catch (error) {
    console.error('SOQL Query error:', error)

    const message = error instanceof Error ? error.message : 'Query execution failed'

    if (message.includes('Unauthorized')) {
      return res.status(401).json({ error: message })
    }

    if (message.includes('Forbidden')) {
      return res.status(403).json({ error: message })
    }

    return res.status(400).json({ error: message })
  }
}
