import { VercelRequest, VercelResponse } from '@vercel/node'
import { createSalesforceClient } from '../utils/salesforce'

interface OpportunityData {
  Name: string
  AccountId: string
  Amount: number
  StageName: string
  CloseDate: string
  Discount__c: number
  Delivery_Cost__c: number
}

/**
 * POST /api/sobjects/opportunity
 * Crea una Opportunity en Salesforce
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
    const data = req.body as OpportunityData

    // Validar datos requeridos
    const requiredFields = ['Name', 'AccountId', 'Amount', 'StageName', 'CloseDate']
    for (const field of requiredFields) {
      if (!(field in data)) {
        return res.status(400).json({ error: `Missing required field: ${field}` })
      }
    }

    // Validar tipos
    if (typeof data.Amount !== 'number' || data.Amount <= 0) {
      return res.status(400).json({ error: 'Amount must be a positive number' })
    }

    if (typeof data.Discount__c !== 'number' || data.Discount__c < 0 || data.Discount__c > 100) {
      return res.status(400).json({ error: 'Discount must be between 0 and 100' })
    }

    if (typeof data.Delivery_Cost__c !== 'number' || data.Delivery_Cost__c < 0) {
      return res.status(400).json({ error: 'Delivery cost must be non-negative' })
    }

    const instanceUrl = process.env.VITE_SALESFORCE_INSTANCE_URL
    if (!instanceUrl) {
      console.error('Missing VITE_SALESFORCE_INSTANCE_URL')
      return res.status(500).json({ error: 'Server configuration error' })
    }

    // Crear cliente de Salesforce
    const sfClient = createSalesforceClient(accessToken, instanceUrl)

    // Crear Opportunity
    const opportunityId = await sfClient.createOpportunity(data)

    return res.status(201).json({
      id: opportunityId,
      success: true,
      message: 'Opportunity created successfully',
    })
  } catch (error) {
    console.error('Create Opportunity error:', error)

    const message = error instanceof Error ? error.message : 'Failed to create opportunity'

    if (message.includes('Unauthorized')) {
      return res.status(401).json({ error: message })
    }

    if (message.includes('Forbidden')) {
      return res.status(403).json({ error: message })
    }

    return res.status(400).json({ error: message })
  }
}
