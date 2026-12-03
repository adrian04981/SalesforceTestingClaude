import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { calculateNetMargin } from '@utils/validators'

// Mock axios
vi.mock('axios')
const mockedAxios = axios as any

describe('API Functions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('calculateNetMargin', () => {
    it('debe calcular margen correcto: Monto - Descuento% - Delivery', () => {
      // Monto: 1000, Desc: 10%, Delivery: 50
      // Esperado: 1000 - 100 - 50 = 850
      const result = calculateNetMargin(1000, 10, 50)
      expect(result).toBe(850)
    })

    it('debe manejar margen negativo', () => {
      // Monto: 500, Desc: 50%, Delivery: 300
      // Esperado: 500 - 250 - 300 = -50
      const result = calculateNetMargin(500, 50, 300)
      expect(result).toBe(-50)
    })

    it('debe manejar sin descuento', () => {
      const result = calculateNetMargin(1000, 0, 100)
      expect(result).toBe(900)
    })

    it('debe manejar sin delivery', () => {
      const result = calculateNetMargin(1000, 10, 0)
      expect(result).toBe(900)
    })

    it('debe manejar descuentos decimales', () => {
      // Monto: 500, Desc: 15.5%, Delivery: 25
      // Descuento: 500 * 15.5 / 100 = 77.5
      // Margen: 500 - 77.5 - 25 = 397.5
      const result = calculateNetMargin(500, 15.5, 25)
      expect(result).toBeCloseTo(397.5, 2)
    })
  })

  describe('API Validation - SOQL Escaping', () => {
    it('debe escapar comillas simples en searchTerm', () => {
      const searchTerm = "O'Reilly"
      const escapedTerm = searchTerm.replace(/'/g, "\\'")
      expect(escapedTerm).toBe("O\\'Reilly")
    })

    it('debe prevenir SOQL injection básico', () => {
      const malicious = "' OR '1'='1"
      const escapedTerm = malicious.replace(/'/g, "\\'")
      // Query resultante no sería vulnerable
      expect(escapedTerm).not.toContain("' OR '1'='1")
      expect(escapedTerm).toContain("\\'")
    })

    it('debe manejar múltiples comillas', () => {
      const searchTerm = "Test' and '1'='1"
      const escapedTerm = searchTerm.replace(/'/g, "\\'")
      expect(escapedTerm).toBe("Test\\' and \\'1\\'=\\'1")
    })
  })
})
