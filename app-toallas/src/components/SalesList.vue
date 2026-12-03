<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Mis Ventas</h2>

    <!-- Filtros -->
    <div class="card mb-6 max-w-2xl">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          @click="setFilter('today')"
          :class="[
            'px-3 py-2 rounded-lg font-medium transition-colors',
            filter === 'today'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          ]"
        >
          Hoy
        </button>
        <button
          @click="setFilter('week')"
          :class="[
            'px-3 py-2 rounded-lg font-medium transition-colors',
            filter === 'week'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          ]"
        >
          Esta semana
        </button>
        <button
          @click="setFilter('month')"
          :class="[
            'px-3 py-2 rounded-lg font-medium transition-colors',
            filter === 'month'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          ]"
        >
          Este mes
        </button>
        <button
          @click="showCustomDatePicker = !showCustomDatePicker"
          :class="[
            'px-3 py-2 rounded-lg font-medium transition-colors',
            showCustomDatePicker
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          ]"
        >
          Custom
        </button>
      </div>

      <!-- Custom Date Picker -->
      <div v-if="showCustomDatePicker" class="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label class="text-sm font-semibold text-gray-700 block mb-1">Desde</label>
          <input v-model="customStart" type="date" class="input-field" />
        </div>
        <div>
          <label class="text-sm font-semibold text-gray-700 block mb-1">Hasta</label>
          <input v-model="customEnd" type="date" class="input-field" />
        </div>
        <button @click="applyCustomFilter" class="btn-primary col-span-2">
          Aplicar filtro
        </button>
      </div>
    </div>

    <!-- Tabla de ventas -->
    <div class="card">
      <div v-if="isLoading" class="text-center py-8">
        <div class="animate-spin text-2xl mb-2">⏳</div>
        <p class="text-gray-600">Cargando ventas...</p>
      </div>

      <div v-else-if="sales.length === 0" class="text-center py-8 text-gray-500">
        No hay ventas en este período
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-4 py-2 text-left font-semibold text-gray-700">Fecha</th>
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
              <td class="px-4 py-2 text-gray-900">{{ formatDate(sale.CreatedDate) }}</td>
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
import { ref, onMounted } from 'vue'
import { getSales, SalesRecord } from '@services/api'
import PhotoLightbox from './PhotoLightbox.vue'
import { CURRENCY } from '@services/config'

type FilterType = 'today' | 'week' | 'month' | 'custom'

const sales = ref<SalesRecord[]>([])
const isLoading = ref(false)
const filter = ref<FilterType>('today')
const showCustomDatePicker = ref(false)
const customStart = ref('')
const customEnd = ref('')
const selectedPhotoId = ref<string | null>(null)

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: CURRENCY.code,
  }).format(value)
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('es-PE', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function margin(sale: SalesRecord): number {
  const discountAmount = sale.Amount * (sale.Discount__c / 100)
  return sale.Amount - discountAmount - sale.Delivery_Cost__c
}

function getFilterDates() {
  const today = new Date()
  const startDate = new Date()

  switch (filter.value) {
    case 'today':
      startDate.setHours(0, 0, 0, 0)
      break
    case 'week':
      startDate.setDate(today.getDate() - today.getDay())
      startDate.setHours(0, 0, 0, 0)
      break
    case 'month':
      startDate.setDate(1)
      startDate.setHours(0, 0, 0, 0)
      break
    case 'custom':
      return {
        startDate: customStart.value ? `${customStart.value}T00:00:00` : '',
        endDate: customEnd.value ? `${customEnd.value}T23:59:59` : '',
      }
  }

  return {
    startDate: startDate.toISOString(),
    endDate: today.toISOString(),
  }
}

async function loadSales() {
  isLoading.value = true
  try {
    const dates = getFilterDates()
    sales.value = await getSales({
      startDate: dates.startDate,
      endDate: dates.endDate,
    })
  } catch (error) {
    console.error('Error loading sales:', error)
  } finally {
    isLoading.value = false
  }
}

function setFilter(newFilter: FilterType) {
  filter.value = newFilter
  showCustomDatePicker.value = false
  loadSales()
}

function applyCustomFilter() {
  if (customStart.value && customEnd.value) {
    filter.value = 'custom'
    loadSales()
  }
}

function viewPhoto(oppId: string) {
  selectedPhotoId.value = oppId
}

onMounted(() => {
  loadSales()
})
</script>
