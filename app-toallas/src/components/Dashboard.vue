<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Caja del Día</h2>

    <!-- Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <!-- Total Ventas -->
      <div class="card">
        <div class="text-sm text-gray-600 mb-1">Ventas hoy</div>
        <div class="text-3xl font-bold text-blue-600">
          {{ formatCurrency(data.ventas) }}
        </div>
        <div class="text-xs text-gray-500 mt-2">{{ data.totalOpp }} transacciones</div>
      </div>

      <!-- Total Descuentos -->
      <div class="card">
        <div class="text-sm text-gray-600 mb-1">Descuentos aplicados</div>
        <div class="text-3xl font-bold text-orange-600">
          -{{ formatCurrency(data.descuentos) }}
        </div>
      </div>

      <!-- Total Delivery -->
      <div class="card">
        <div class="text-sm text-gray-600 mb-1">Costo delivery</div>
        <div class="text-3xl font-bold text-purple-600">
          -{{ formatCurrency(data.delivery) }}
        </div>
      </div>

      <!-- Margen Neto -->
      <div
        :class="[
          'card',
          data.margen < 0 ? 'border-2 border-red-500 bg-red-50' : ''
        ]"
      >
        <div class="text-sm text-gray-600 mb-1">Margen neto</div>
        <div
          :class="[
            'text-3xl font-bold',
            data.margen < 0 ? 'text-red-600' : 'text-green-600'
          ]"
        >
          {{ formatCurrency(data.margen) }}
        </div>
        <div v-if="data.margen < 0" class="text-xs text-red-600 mt-2 font-semibold">
          ⚠️ NEGATIVO
        </div>
        <div v-else class="text-xs text-green-600 mt-2">
          ✅ Cuadra
        </div>
      </div>
    </div>

    <!-- Alert if negative margin -->
    <div v-if="data.margen < 0" class="alert alert-error mb-6">
      ⚠️ El margen neto es negativo. Revisa los descuentos y costos de envío.
    </div>

    <!-- Tabla de últimas ventas -->
    <div class="card">
      <h3 class="text-lg font-semibold mb-4">Últimas ventas del día</h3>

      <div v-if="isLoading" class="text-center py-8">
        <div class="animate-spin text-2xl mb-2">⏳</div>
        <p class="text-gray-600">Cargando ventas...</p>
      </div>

      <div v-else-if="sales.length === 0" class="text-center py-8 text-gray-500">
        No hay ventas hoy
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-4 py-2 text-left font-semibold text-gray-700">Hora</th>
              <th class="px-4 py-2 text-left font-semibold text-gray-700">Cliente</th>
              <th class="px-4 py-2 text-right font-semibold text-gray-700">Monto</th>
              <th class="px-4 py-2 text-right font-semibold text-gray-700">Desc.</th>
              <th class="px-4 py-2 text-right font-semibold text-gray-700">Delivery</th>
              <th class="px-4 py-2 text-right font-semibold text-gray-700">Margen</th>
              <th class="px-4 py-2 text-center font-semibold text-gray-700">Foto</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in sales" :key="sale.Id" class="border-b border-gray-200 hover:bg-gray-50">
              <td class="px-4 py-2 text-gray-900">{{ formatTime(sale.CreatedDate) }}</td>
              <td class="px-4 py-2 text-gray-900">{{ sale.Account.Name }}</td>
              <td class="px-4 py-2 text-right font-semibold">{{ formatCurrency(sale.Amount) }}</td>
              <td class="px-4 py-2 text-right text-orange-600">-{{ formatCurrency(sale.Discount__c * sale.Amount / 100) }}</td>
              <td class="px-4 py-2 text-right text-purple-600">-{{ formatCurrency(sale.Delivery_Cost__c) }}</td>
              <td
                class="px-4 py-2 text-right font-semibold"
                :class="margin(sale) < 0 ? 'text-red-600' : 'text-green-600'"
              >
                {{ formatCurrency(margin(sale)) }}
              </td>
              <td class="px-4 py-2 text-center">
                <button
                  @click="viewPhoto(sale.Id)"
                  class="text-blue-600 hover:text-blue-800 font-medium"
                  title="Ver foto"
                >
                  📸
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Photo Lightbox -->
    <PhotoLightbox v-if="selectedPhotoId" :attachment-id="selectedPhotoId" @close="selectedPhotoId = null" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { loadDashboard, getSales, SalesRecord, DashboardData } from '@services/api'
import PhotoLightbox from './PhotoLightbox.vue'
import { CURRENCY } from '@services/config'

const data = ref<DashboardData>({
  ventas: 0,
  descuentos: 0,
  delivery: 0,
  margen: 0,
  totalOpp: 0,
})

const sales = ref<SalesRecord[]>([])
const isLoading = ref(false)
const selectedPhotoId = ref<string | null>(null)
let refreshInterval: NodeJS.Timeout

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: CURRENCY.code,
  }).format(value)
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function margin(sale: SalesRecord): number {
  const discountAmount = sale.Amount * (sale.Discount__c / 100)
  return sale.Amount - discountAmount - sale.Delivery_Cost__c
}

async function loadData() {
  isLoading.value = true
  try {
    const [dashboardData, salesData] = await Promise.all([
      loadDashboard(),
      getSales({ startDate: 'TODAY' }),
    ])

    data.value = dashboardData
    sales.value = salesData
  } catch (error) {
    console.error('Error loading dashboard data:', error)
  } finally {
    isLoading.value = false
  }
}

function viewPhoto(oppId: string) {
  selectedPhotoId.value = oppId
}

onMounted(() => {
  loadData()

  // Refresh cada 30 segundos
  refreshInterval = setInterval(loadData, 30000)
})

onBeforeUnmount(() => {
  if (refreshInterval) {
    clearInterval(refreshInterval)
  }
})
</script>
