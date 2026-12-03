import { VercelRequest, VercelResponse } from '@vercel/node'
import { createSalesforceClient } from '../utils/salesforce'
import { IncomingForm } from 'formidable'
import fs from 'fs'

/**
 * POST /api/sobjects/attachment
 * Crea un Attachment en Salesforce
 * Espera: multipart/form-data con parentId, name, body (file)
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

    // Parsear form data
    const form = new IncomingForm()
    const [fields, files] = await form.parse(req)

    const parentId = fields.parentId?.[0]
    const name = fields.name?.[0]
    const bodyFile = files.body?.[0]

    if (!parentId || !name || !bodyFile) {
      return res.status(400).json({
        error: 'Missing required fields: parentId, name, body',
      })
    }

    // Validar tamaño del archivo (máx 5MB)
    const maxSize = 5 * 1024 * 1024
    if (bodyFile.size > maxSize) {
      return res.status(400).json({
        error: 'File is too large. Maximum size is 5MB',
      })
    }

    // Validar tipo de archivo
    const validTypes = ['image/jpeg', 'image/png']
    if (!validTypes.includes(bodyFile.mimetype || '')) {
      return res.status(400).json({
        error: 'Invalid file type. Only JPEG and PNG are allowed',
      })
    }

    // Leer el contenido del archivo
    const fileContent = fs.readFileSync(bodyFile.filepath)
    const base64Content = fileContent.toString('base64')

    const instanceUrl = process.env.VITE_SALESFORCE_INSTANCE_URL
    if (!instanceUrl) {
      console.error('Missing VITE_SALESFORCE_INSTANCE_URL')
      return res.status(500).json({ error: 'Server configuration error' })
    }

    // Crear cliente de Salesforce
    const sfClient = createSalesforceClient(accessToken, instanceUrl)

    // Crear Attachment
    const attachmentId = await sfClient.createAttachment({
      ParentId: parentId,
      Name: name,
      Body: base64Content,
    })

    return res.status(201).json({
      id: attachmentId,
      success: true,
      message: 'Attachment created successfully',
    })
  } catch (error) {
    console.error('Create Attachment error:', error)

    const message = error instanceof Error ? error.message : 'Failed to create attachment'

    if (message.includes('Unauthorized')) {
      return res.status(401).json({ error: message })
    }

    if (message.includes('Forbidden')) {
      return res.status(403).json({ error: message })
    }

    return res.status(400).json({ error: message })
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}
