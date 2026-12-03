import { FILE_CONFIG } from '@services/config'

export interface ValidationError {
  field: string
  message: string
}

export function validateAmount(amount: number): ValidationError | null {
  if (amount <= 0) {
    return { field: 'amount', message: 'El monto debe ser mayor a 0' }
  }
  return null
}

export function validateDiscount(discount: number): ValidationError | null {
  if (discount < 0 || discount > 100) {
    return { field: 'discount', message: 'El descuento debe estar entre 0% y 100%' }
  }
  return null
}

export function validateDelivery(delivery: number): ValidationError | null {
  if (delivery < 0) {
    return { field: 'delivery', message: 'El costo de envío no puede ser negativo' }
  }
  return null
}

export function validateFile(file: File): ValidationError | null {
  if (!file) {
    return { field: 'file', message: 'Debes adjuntar una foto' }
  }

  if (!FILE_CONFIG.acceptedTypes.includes(file.type)) {
    return {
      field: 'file',
      message: `Solo se aceptan archivos JPEG y PNG. Tipo actual: ${file.type}`,
    }
  }

  if (file.size > FILE_CONFIG.maxSize) {
    return {
      field: 'file',
      message: `El archivo es muy grande. Máximo: 5MB. Tamaño actual: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
    }
  }

  return null
}

export function validateAccountId(accountId: string): ValidationError | null {
  if (!accountId || accountId.trim() === '') {
    return { field: 'accountId', message: 'Debes seleccionar un cliente' }
  }
  return null
}

export function validateSaleForm(data: {
  accountId: string
  amount: number
  discount: number
  delivery: number
  file?: File
}): ValidationError[] {
  const errors: ValidationError[] = []

  const accountError = validateAccountId(data.accountId)
  if (accountError) errors.push(accountError)

  const amountError = validateAmount(data.amount)
  if (amountError) errors.push(amountError)

  const discountError = validateDiscount(data.discount)
  if (discountError) errors.push(discountError)

  const deliveryError = validateDelivery(data.delivery)
  if (deliveryError) errors.push(deliveryError)

  if (data.file) {
    const fileError = validateFile(data.file)
    if (fileError) errors.push(fileError)
  }

  return errors
}

export function calculateNetMargin(
  amount: number,
  discount: number,
  delivery: number
): number {
  const discountAmount = amount * (discount / 100)
  return amount - discountAmount - delivery
}
