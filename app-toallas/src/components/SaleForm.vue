<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Nueva Venta</h2>

    <!-- Progress Bar -->
    <div class="mb-8">
      <div class="flex justify-between mb-2">
        <span class="text-sm font-semibold text-gray-700">Paso {{ currentStep }} de 6</span>
        <span class="text-sm text-gray-500">{{ stepTitles[currentStep - 1] }}</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2">
        <div
          class="bg-blue-600 h-2 rounded-full transition-all duration-300"
          :style="{ width: `${(currentStep / 6) * 100}%` }"
        />
      </div>
    </div>

    <div class="card max-w-2xl">
      <!-- Paso 1: Seleccionar Cliente -->
      <div v-if="currentStep === 1">
        <h3 class="text-xl font-semibold mb-4">¿Qué cliente?</h3>
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Busca por nombre del cliente..."
            class="input-field"
            @input="searchAccounts"
            @focus="isSearchOpen = true"
          />

          <!-- Search Results Dropdown -->
          <div
            v-if="isSearchOpen && filteredAccounts.length > 0"
            class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10"
          >
            <button
              v-for="account in filteredAccounts"
              :key="account.Id"
              type="button"
              @click="selectAccount(account)"
              class="w-full text-left px-4 py-2 hover:bg-blue-50 border-b border-gray-200 last:border-0"
            >
              <div class="font-medium text-gray-900">{{ account.Name }}</div>
              <div class="text-xs text-gray-500">{{ account.Id }}</div>
            </button>
          </div>
        </div>

        <!-- Selected Account -->
        <div v-if="form.accountId" class="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div class="font-semibold text-gray-900">Cliente seleccionado:</div>
          <div class="text-sm text-gray-700">{{ selectedAccountName }}</div>
        </div>

        <div v-if="errors.accountId" class="text-error">{{ errors.accountId }}</div>
      </div>

      <!-- Paso 2: Monto Base -->
      <div v-if="currentStep === 2">
        <h3 class="text-xl font-semibold mb-4">Monto base ({{ CURRENCY.code }})</h3>
        <input
          v-model.number="form.amount"
          type="number"
          placeholder="Ej: 500.00"
          step="0.01"
          min="0"
          class="input-field text-lg"
        />
        <div v-if="errors.amount" class="text-error">{{ errors.amount }}</div>
      </div>

      <!-- Paso 3: Descuento -->
      <div v-if="currentStep === 3">
        <h3 class="text-xl font-semibold mb-4">Descuento (%)</h3>
        <div class="flex gap-4">
          <input
            v-model.number="form.discount"
            type="number"
            placeholder="0"
            step="0.01"
            min="0"
            max="100"
            class="input-field flex-1 text-lg"
          />
          <div class="text-right">
            <div class="text-sm text-gray-600">Descuento:</div>
            <div class="text-2xl font-bold text-orange-600">
              -{{ formatCurrency(form.amount * form.discount / 100) }}
            </div>
          </div>
        </div>
        <div v-if="errors.discount" class="text-error">{{ errors.discount }}</div>
      </div>

      <!-- Paso 4: Costo Delivery -->
      <div v-if="currentStep === 4">
        <h3 class="text-xl font-semibold mb-4">Costo delivery ({{ CURRENCY.code }})</h3>
        <input
          v-model.number="form.delivery"
          type="number"
          placeholder="0.00"
          step="0.01"
          min="0"
          class="input-field text-lg"
        />
        <div v-if="errors.delivery" class="text-error">{{ errors.delivery }}</div>
      </div>

      <!-- Paso 5: Margen Neto Calculado -->
      <div v-if="currentStep === 5">
        <h3 class="text-xl font-semibold mb-4">Resumen de Margen Neto</h3>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div class="p-3 bg-gray-50 rounded">
              <div class="text-sm text-gray-600">Monto base</div>
              <div class="text-2xl font-bold">{{ formatCurrency(form.amount) }}</div>
            </div>
            <div class="p-3 bg-orange-50 rounded">
              <div class="text-sm text-gray-600">Descuento</div>
              <div class="text-2xl font-bold text-orange-600">
                -{{ formatCurrency(form.amount * form.discount / 100) }}
              </div>
            </div>
            <div class="p-3 bg-purple-50 rounded">
              <div class="text-sm text-gray-600">Delivery</div>
              <div class="text-2xl font-bold text-purple-600">
                -{{ formatCurrency(form.delivery) }}
              </div>
            </div>
            <div
              :class="[
                'p-3 rounded',
                netMargin < 0 ? 'bg-red-50' : 'bg-green-50'
              ]"
            >
              <div class="text-sm text-gray-600">Margen neto</div>
              <div
                :class="[
                  'text-2xl font-bold',
                  netMargin < 0 ? 'text-red-600' : 'text-green-600'
                ]"
              >
                {{ formatCurrency(netMargin) }}
              </div>
            </div>
          </div>

          <div
            v-if="netMargin < 0"
            class="alert alert-warning"
          >
            ⚠️ El margen neto es negativo. ¿Estás seguro de continuar?
          </div>
        </div>
      </div>

      <!-- Paso 6: Adjuntar Foto -->
      <div v-if="currentStep === 6">
        <h3 class="text-xl font-semibold mb-4">Adjunta foto de pago</h3>

        <div class="mb-4">
          <label class="block border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              @change="onFileSelected"
              class="hidden"
            />
            <div class="text-4xl mb-2">📸</div>
            <div class="font-semibold text-gray-900">Click para seleccionar foto</div>
            <div class="text-sm text-gray-600 mt-1">o arrastra el archivo aquí</div>
            <div class="text-xs text-gray-500 mt-2">JPEG o PNG, máx 5MB</div>
          </label>
        </div>

        <!-- Preview -->
        <div v-if="filePreview" class="mb-4">
          <div class="text-sm font-semibold text-gray-700 mb-2">Vista previa:</div>
          <img
            :src="filePreview"
            :alt="form.file?.name"
            class="max-w-full max-h-64 rounded-lg shadow"
          />
          <div class="text-xs text-gray-600 mt-2">{{ form.file?.name }}</div>
        </div>

        <div v-if="errors.file" class="text-error">{{ errors.file }}</div>
      </div>

      <!-- Errors Summary -->
      <div v-if="Object.keys(errors).length > 0" class="mt-4 alert alert-error">
        <div class="font-semibold mb-2">Por favor corrige los siguientes errores:</div>
        <ul class="list-disc list-inside">
          <li v-for="(message, field) in errors" :key="field">{{ message }}</li>
        </ul>
      </div>

      <!-- Buttons -->
      <div class="flex gap-3 mt-8">
        <button
          @click="previousStep"
          v-if="currentStep > 1"
          class="btn-secondary flex-1"
        >
          Anterior
        </button>

        <button
          @click="nextStep"
          v-if="currentStep < 6"
          :disabled="isValidatingStep"
          class="btn-primary flex-1"
        >
          {{ isValidatingStep ? 'Validando...' : 'Siguiente' }}
        </button>

        <button
          @click="submitForm"
          v-if="currentStep === 6"
          :disabled="isSubmitting || Object.keys(errors).length > 0"
          class="btn-primary flex-1"
        >
          {{ isSubmitting ? 'Guardando...' : '✅ Guardar venta' }}
        </button>
      </div>

      <!-- Success Message -->
      <div v-if="successMessage" class="mt-4 alert alert-success">
        {{ successMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { searchAccounts as searchAccountsAPI, createOpportunity, uploadAttachment, SalesforceAccount } from '@services/api'
import { validateSaleForm, calculateNetMargin } from '@utils/validators'
import { CURRENCY } from '@services/config'

const emit = defineEmits<{
  saleCreated: []
}>()

const stepTitles = [
  'Selecciona cliente',
  'Ingresa monto',
  'Aplica descuento',
  'Costo delivery',
  'Revisa margen',
  'Adjunta foto',
]

const currentStep = ref(1)
const isValidatingStep = ref(false)
const isSubmitting = ref(false)
const successMessage = ref('')
const searchQuery = ref('')
const isSearchOpen = ref(false)
const filteredAccounts = ref<SalesforceAccount[]>([])
const selectedAccountName = ref('')
const filePreview = ref<string | null>(null)

const form = ref({
  accountId: '',
  amount: 0,
  discount: 0,
  delivery: 0,
  file: null as File | null,
})

const errors = ref<Record<string, string>>({})

const netMargin = computed(() =>
  calculateNetMargin(form.value.amount, form.value.discount, form.value.delivery)
)

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: CURRENCY.code,
  }).format(value)
}

async function searchAccounts(event: Event) {
  const query = (event.target as HTMLInputElement).value
  if (query.length < 2) {
    filteredAccounts.value = []
    return
  }

  try {
    filteredAccounts.value = await searchAccountsAPI(query)
  } catch (error) {
    console.error('Search error:', error)
  }
}

function selectAccount(account: SalesforceAccount) {
  form.value.accountId = account.Id
  selectedAccountName.value = account.Name
  isSearchOpen.value = false
  searchQuery.value = account.Name
}

function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file) {
    form.value.file = file

    // Crear preview
    const reader = new FileReader()
    reader.onload = (e) => {
      filePreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

function validateStep(): boolean {
  errors.value = {}

  if (currentStep.value === 1) {
    if (!form.value.accountId) {
      errors.value.accountId = 'Debes seleccionar un cliente'
      return false
    }
  }

  if (currentStep.value === 2) {
    if (form.value.amount <= 0) {
      errors.value.amount = 'El monto debe ser mayor a 0'
      return false
    }
  }

  if (currentStep.value === 3) {
    if (form.value.discount < 0 || form.value.discount > 100) {
      errors.value.discount = 'El descuento debe estar entre 0% y 100%'
      return false
    }
  }

  if (currentStep.value === 4) {
    if (form.value.delivery < 0) {
      errors.value.delivery = 'El costo de envío no puede ser negativo'
      return false
    }
  }

  if (currentStep.value === 6) {
    if (!form.value.file) {
      errors.value.file = 'Debes adjuntar una foto'
      return false
    }

    if (!['image/jpeg', 'image/png'].includes(form.value.file.type)) {
      errors.value.file = 'Solo se aceptan fotos JPEG y PNG'
      return false
    }

    if (form.value.file.size > 5 * 1024 * 1024) {
      errors.value.file = 'La foto es muy grande (máx 5MB)'
      return false
    }
  }

  return true
}

function nextStep() {
  if (!validateStep()) return

  if (currentStep.value < 6) {
    currentStep.value++
  }
}

function previousStep() {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

async function submitForm() {
  if (!validateStep()) return

  isSubmitting.value = true
  successMessage.value = ''
  errors.value = {}

  try {
    // Crear Opportunity
    const oppId = await createOpportunity({
      Name: `Venta ${new Date().toLocaleDateString('es-PE')}`,
      AccountId: form.value.accountId,
      Amount: form.value.amount,
      StageName: 'Closed Won',
      CloseDate: new Date().toISOString().split('T')[0],
      Discount__c: form.value.discount,
      Delivery_Cost__c: form.value.delivery,
    })

    // Adjuntar foto
    if (form.value.file) {
      await uploadAttachment(oppId, form.value.file)
    }

    successMessage.value = `¡Venta guardada! ID: ${oppId}`

    // Reset form
    setTimeout(() => {
      currentStep.value = 1
      form.value = {
        accountId: '',
        amount: 0,
        discount: 0,
        delivery: 0,
        file: null,
      }
      filePreview.value = null
      selectedAccountName.value = ''
      searchQuery.value = ''
      successMessage.value = ''
      emit('saleCreated')
    }, 2000)
  } catch (error) {
    errors.value._submit = error instanceof Error ? error.message : 'Error al guardar la venta'
  } finally {
    isSubmitting.value = false
  }
}
</script>
