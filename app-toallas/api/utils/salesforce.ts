import axios, { AxiosInstance, AxiosError } from 'axios'

export class SalesforceClient {
  private client: AxiosInstance
  private instanceUrl: string
  private accessToken: string

  constructor(instanceUrl: string, accessToken: string) {
    this.instanceUrl = instanceUrl
    this.accessToken = accessToken

    this.client = axios.create({
      baseURL: `${instanceUrl}/services/data`,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    })
  }

  /**
   * Ejecutar query SOQL
   */
  async query<T extends Record<string, any>>(soql: string): Promise<T[]> {
    try {
      const response = await this.client.get('/v68.0/query', {
        params: { q: soql },
      })

      return response.data.records || []
    } catch (error) {
      this.handleError(error, 'SOQL Query')
    }
  }

  /**
   * Crear registro en un objeto
   */
  async create<T extends Record<string, any>>(
    sobjectType: string,
    data: T
  ): Promise<{ id: string; success: boolean }> {
    try {
      const response = await this.client.post(`/v68.0/sobjects/${sobjectType}`, data)
      return {
        id: response.data.id,
        success: response.data.success,
      }
    } catch (error) {
      this.handleError(error, `Create ${sobjectType}`)
    }
  }

  /**
   * Crear Opportunity
   */
  async createOpportunity(data: Record<string, any>): Promise<string> {
    const result = await this.create('Opportunity', data)
    return result.id
  }

  /**
   * Crear Attachment
   */
  async createAttachment(data: Record<string, any>): Promise<string> {
    const result = await this.create('Attachment', data)
    return result.id
  }

  /**
   * Obtener Attachment
   */
  async getAttachmentBody(attachmentId: string): Promise<Buffer> {
    try {
      const response = await this.client.get(
        `/v68.0/sobjects/Attachment/${attachmentId}/Body`,
        {
          responseType: 'arraybuffer',
        }
      )
      return Buffer.from(response.data)
    } catch (error) {
      this.handleError(error, 'Get Attachment')
    }
  }

  /**
   * Manejo de errores
   */
  private handleError(error: any, context: string): never {
    if (axios.isAxiosError(error)) {
      console.error(`${context} Error:`, {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      })

      if (error.response?.status === 401) {
        throw new Error('Unauthorized: Access token is invalid or expired')
      }

      if (error.response?.status === 403) {
        throw new Error('Forbidden: Permission denied')
      }

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message)
      }

      throw new Error(`${context} failed: ${error.message}`)
    }

    throw error
  }
}

/**
 * Factory para crear cliente de Salesforce
 */
export function createSalesforceClient(
  accessToken: string,
  instanceUrl: string = process.env.VITE_SALESFORCE_INSTANCE_URL || ''
): SalesforceClient {
  return new SalesforceClient(instanceUrl, accessToken)
}
