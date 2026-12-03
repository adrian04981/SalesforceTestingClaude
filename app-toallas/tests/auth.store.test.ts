import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@stores/auth'

// Mock localStorage with actual storage
let store: Record<string, string> = {}
const localStorageMock = {
  getItem: (key: string) => store[key] || null,
  setItem: (key: string, value: string) => { store[key] = value },
  removeItem: (key: string) => { delete store[key] },
  clear: () => { store = {} },
}

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('localStorage', localStorageMock)
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  afterEach(() => {
    localStorageMock.clear()
    vi.unstubAllGlobals()
  })

  describe('initialization', () => {
    it('debe inicializar con estado vacío', () => {
      const store = useAuthStore()
      expect(store.token).toBeNull()
      expect(store.userEmail).toBeNull()
      expect(store.isAuthenticated).toBe(false)
    })

    it('debe recuperar token del localStorage', () => {
      localStorage.setItem('sf_token', 'test-token-123')
      const store = useAuthStore()
      expect(store.token).toBe('test-token-123')
      expect(store.isAuthenticated).toBe(true)
    })
  })

  describe('setUserInfo', () => {
    it('debe guardar email e instance URL', () => {
      const store = useAuthStore()
      store.setUserInfo('user@example.com', 'https://example.my.salesforce.com')

      expect(store.userEmail).toBe('user@example.com')
      expect(store.instanceUrl).toBe('https://example.my.salesforce.com')
      expect(localStorage.getItem('sf_user_email')).toBe('user@example.com')
      expect(localStorage.getItem('sf_instance_url')).toBe('https://example.my.salesforce.com')
    })
  })

  describe('logout', () => {
    it('debe limpiar token y datos del usuario', () => {
      const store = useAuthStore()

      // Setup
      store.token = 'test-token'
      store.userEmail = 'user@example.com'
      localStorage.setItem('sf_token', 'test-token')
      localStorage.setItem('sf_user_email', 'user@example.com')

      // Logout
      store.logout()

      // Verificar
      expect(store.token).toBeNull()
      expect(store.userEmail).toBeNull()
      expect(store.isAuthenticated).toBe(false)
      expect(localStorage.getItem('sf_token')).toBeNull()
      expect(localStorage.getItem('sf_user_email')).toBeNull()
    })
  })

  describe('computed properties', () => {
    it('isAuthenticated debe ser true si hay token', () => {
      const store = useAuthStore()

      store.token = null
      expect(store.isAuthenticated).toBe(false)

      store.token = 'test-token'
      expect(store.isAuthenticated).toBe(true)
    })
  })
})
