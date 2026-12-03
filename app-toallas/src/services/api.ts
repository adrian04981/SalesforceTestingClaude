import axios, { AxiosInstance, AxiosError } from 'axios'
import { API_CONFIG } from './config'

const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.baseUrl,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para añadir token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('sf_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Interceptor para manejar errores
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sf_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface SalesforceAccount {
  Id: string
  Name: string
}

export interface SalesforceOpportunity {
  Id?: string
  Name: string
  AccountId: string
  Amount: number
  StageName: string
  CloseDate: string
  Discount__c: number
  Delivery_Cost__c: number
}

export interface DashboardData {
  ventas: number
  descuentos: number
  delivery: number
  margen: number
  totalOpp: number
}

export interface SalesRecord {
  Id: string
  Name: string
  Account: { Name: string }
  Amount: number
  Discount__c: number
  Delivery_Cost__c: number
  CreatedDate: string
}

// OAuth
export async function getOAuthToken(code: string): Promise<string> {
  try {
    const response = await apiClient.post('/api/oauth/token', { code })
    return response.data.access_token
  } catch (error) {
    console.error('Error exchanging code for token:', error)
    throw new Error('No se pudo autenticar. Por favor, intenta de nuevo.')
  }
}

// Accounts - Búsqueda de clientes
export async function searchAccounts(searchTerm: string): Promise<SalesforceAccount[]> {
  try {
    // Escapar comillas para prevenir SOQL injection
    const escapedTerm = searchTerm.replace(/'/g, "\\'")
    const response = await apiClient.post('/api/soql/query', {
      query: `SELECT Id, Name FROM Account WHERE Name LIKE '%${escapedTerm}%' LIMIT 10`,
    })
    return response.data.records || []
  } catch (error) {
    console.error('Error searching accounts:', error)
    return []
  }
}

// Dashboard - Estadísticas del día
export async function loadDashboard(): Promise<DashboardData> {
  try {
    const response = await apiClient.post('/api/soql/query', {
      query: `SELECT
        SUM(Amount) totalVentas,
        COUNT(Id) totalOpp,
        SUM(Discount__c * Amount / 100) totalDescuentos,
        SUM(Delivery_Cost__c) totalDelivery
      FROM Opportunity
      WHERE CreatedDate = TODAY`,
    })

    const record = response.data.records?.[0] || {}
    return {
      ventas: record.totalVentas || 0,
      descuentos: record.totalDescuentos || 0,
      delivery: record.totalDelivery || 0,
      margen: (record.totalVentas || 0) - (record.totalDescuentos || 0) - (record.totalDelivery || 0),
      totalOpp: record.totalOpp || 0,
    }
  } catch (error) {
    console.error('Error loading dashboard:', error)
    throw new Error('Error al cargar el dashboard')
  }
}

// Sales - Listar ventas con filtros
export async function getSales(filters: {
  startDate?: string
  endDate?: string
}): Promise<SalesRecord[]> {
  try {
    let whereClause = '1=1'
    if (filters.startDate && filters.endDate) {
      whereClause = `CreatedDate >= ${filters.startDate} AND CreatedDate < ${filters.endDate}`
    } else if (filters.startDate) {
      whereClause = `CreatedDate >= ${filters.startDate}`
    }

    const response = await apiClient.post('/api/soql/query', {
      query: `SELECT
        Id, Name, Account.Name, Amount, Discount__c, Delivery_Cost__c, CreatedDate
      FROM Opportunity
      WHERE ${whereClause}
      ORDER BY CreatedDate DESC
      LIMIT 50`,
    })

    return response.data.records || []
  } catch (error) {
    console.error('Error loading sales:', error)
    return []
  }
}

// Opportunities - Crear venta
export async function createOpportunity(opp: SalesforceOpportunity): Promise<string> {
  try {
    const response = await apiClient.post('/api/sobjects/opportunity', opp)
    return response.data.id
  } catch (error) {
    console.error('Error creating opportunity:', error)
    throw new Error('Error al crear la venta')
  }
}

// Attachments - Adjuntar foto
export async function uploadAttachment(
  parentId: string,
  file: File
): Promise<string> {
  try {
    const formData = new FormData()
    formData.append('parentId', parentId)
    formData.append('name', file.name)
    formData.append('body', file)

    const response = await apiClient.post('/api/sobjects/attachment', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data.id
  } catch (error) {
    console.error('Error uploading attachment:', error)
    throw new Error('Error al adjuntar la foto')
  }
}

// Attachments - Obtener foto
export async function getAttachmentBody(attachmentId: string): Promise<Blob> {
  try {
    const response = await apiClient.get(
      `/api/sobjects/attachment/${attachmentId}`,
      {
        responseType: 'blob',
      }
    )
    return response.data
  } catch (error) {
    console.error('Error fetching attachment:', error)
    throw new Error('Error al obtener la foto')
  }
}

export default apiClient
