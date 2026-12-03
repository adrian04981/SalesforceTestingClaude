<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Toallas App</h1>
          <p class="text-sm text-gray-600">{{ authStore.userEmail }}</p>
        </div>
        <button
          @click="logout"
          class="btn-secondary"
        >
          Cerrar sesión
        </button>
      </div>
    </header>

    <!-- Tabs Navigation -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex gap-8" aria-label="Tabs">
          <button
            @click="activeTab = 'dashboard'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm',
              activeTab === 'dashboard'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Dashboard
          </button>
          <button
            @click="activeTab = 'nueva-venta'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm',
              activeTab === 'nueva-venta'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Nueva Venta
          </button>
          <button
            @click="activeTab = 'mis-ventas'"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm',
              activeTab === 'mis-ventas'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            ]"
          >
            Mis Ventas
          </button>
        </nav>
      </div>
    </div>

    <!-- Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Dashboard Tab -->
      <Dashboard v-if="activeTab === 'dashboard'" />

      <!-- Nueva Venta Tab -->
      <SaleForm v-if="activeTab === 'nueva-venta'" @sale-created="onSaleCreated" />

      <!-- Mis Ventas Tab -->
      <SalesList v-if="activeTab === 'mis-ventas'" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@stores/auth'
import Dashboard from '@components/Dashboard.vue'
import SaleForm from '@components/SaleForm.vue'
import SalesList from '@components/SalesList.vue'

const router = useRouter()
const authStore = useAuthStore()
const activeTab = ref<'dashboard' | 'nueva-venta' | 'mis-ventas'>('dashboard')

function logout() {
  authStore.logout()
  router.push('/login')
}

function onSaleCreated() {
  // Cambiar a Mis Ventas o Dashboard después de crear venta
  activeTab.value = 'dashboard'
}
</script>
