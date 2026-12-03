export const SALESFORCE_CONFIG = {
  clientId: import.meta.env.VITE_SALESFORCE_CLIENT_ID || '',
  instanceUrl: import.meta.env.VITE_SALESFORCE_INSTANCE_URL || 'https://resourceful-shark-smwdoj.my.salesforce.com',
  redirectUri: import.meta.env.VITE_SALESFORCE_REDIRECT_URI || 'http://localhost:5173/callback',
  apiVersion: 'v68.0',
}

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 30000,
}

export const CURRENCY = {
  code: 'PEN',
  symbol: 'S/',
}

export const TOAST_DURATION = 3000

export const FILE_CONFIG = {
  maxSize: 5 * 1024 * 1024, // 5MB
  acceptedTypes: ['image/jpeg', 'image/png'],
  acceptedExtensions: '.jpg,.jpeg,.png',
}
