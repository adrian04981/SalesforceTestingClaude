import { describe, it, expect } from 'vitest'
import {
  validateAmount,
  validateDiscount,
  validateDelivery,
  validateAccountId,
  calculateNetMargin,
} from '@utils/validators'

describe('Validators', () => {
  describe('validateAmount', () => {
    it('debe aceptar monto > 0', () => {
      const result = validateAmount(100)
      expect(result).toBeNull()
    })

    it('debe rechazar monto <= 0', () => {
      const result = validateAmount(0)
      expect(result).not.toBeNull()
      expect(result?.field).toBe('amount')
    })

    it('debe rechazar monto negativo', () => {
      const result = validateAmount(-50)
      expect(result).not.toBeNull()
    })
  })

  describe('validateDiscount', () => {
    it('debe aceptar descuento entre 0-100%', () => {
      expect(validateDiscount(0)).toBeNull()
      expect(validateDiscount(50)).toBeNull()
      expect(validateDiscount(100)).toBeNull()
    })

    it('debe rechazar descuento < 0', () => {
      const result = validateDiscount(-1)
      expect(result).not.toBeNull()
    })

    it('debe rechazar descuento > 100', () => {
      const result = validateDiscount(101)
      expect(result).not.toBeNull()
    })
  })

  describe('validateDelivery', () => {
    it('debe aceptar delivery >= 0', () => {
      expect(validateDelivery(0)).toBeNull()
      expect(validateDelivery(50)).toBeNull()
    })

    it('debe rechazar delivery < 0', () => {
      const result = validateDelivery(-1)
      expect(result).not.toBeNull()
    })
  })

  describe('validateAccountId', () => {
    it('debe aceptar ID válido', () => {
      const result = validateAccountId('001xx000003DHP')
      expect(result).toBeNull()
    })

    it('debe rechazar ID vacío', () => {
      const result = validateAccountId('')
      expect(result).not.toBeNull()
    })

    it('debe rechazar ID con solo espacios', () => {
      const result = validateAccountId('   ')
      expect(result).not.toBeNull()
    })
  })

  describe('calculateNetMargin', () => {
    it('debe calcular margen correcto (monto - descuento - delivery)', () => {
      // monto: 1000, descuento: 10% (100), delivery: 50
      // margen = 1000 - 100 - 50 = 850
      const margin = calculateNetMargin(1000, 10, 50)
      expect(margin).toBe(850)
    })

    it('debe manejar margen negativo', () => {
      // monto: 500, descuento: 50% (250), delivery: 300
      // margen = 500 - 250 - 300 = -50
      const margin = calculateNetMargin(500, 50, 300)
      expect(margin).toBe(-50)
    })

    it('debe manejar sin descuento ni delivery', () => {
      const margin = calculateNetMargin(1000, 0, 0)
      expect(margin).toBe(1000)
    })
  })
})
