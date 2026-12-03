<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Toallas App</h1>
        <p class="text-gray-600">Gestión de ventas de toallas para autos</p>
      </div>

      <div class="mb-6">
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p class="text-sm text-blue-900">
            Inicia sesión con tu cuenta de Salesforce para acceder a la aplicación.
          </p>
        </div>

        <button
          @click="loginWithSalesforce"
          :disabled="isLoading"
          class="w-full btn-primary flex items-center justify-center gap-3 py-3 text-lg"
        >
          <svg v-if="!isLoading" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
              clip-rule="evenodd"
            />
          </svg>
          <span v-if="isLoading" class="animate-spin">⏳</span>
          {{ isLoading ? 'Conectando...' : 'Iniciar sesión con Salesforce' }}
        </button>
      </div>

      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <div class="mt-6 text-center text-xs text-gray-500">
        <p>Esta aplicación usa OAuth 2.0 de Salesforce</p>
        <p>Los datos están completamente seguros</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@stores/auth'
import { SALESFORCE_CONFIG } from '@services/config'

const router = useRouter()
const authStore = useAuthStore()
const isLoading = ref(false)
const error = ref('')

function loginWithSalesforce() {
  isLoading.value = true
  error.value = ''

  if (!SALESFORCE_CONFIG.clientId) {
    error.value = 'Error: Client ID no configurado. Verifica las variables de entorno.'
    isLoading.value = false
    return
  }

  const authUrl = new URL(
    '/services/oauth2/authorize',
    SALESFORCE_CONFIG.instanceUrl
  )

  authUrl.searchParams.append('client_id', SALESFORCE_CONFIG.clientId)
  authUrl.searchParams.append('redirect_uri', SALESFORCE_CONFIG.redirectUri)
  authUrl.searchParams.append('response_type', 'code')
  authUrl.searchParams.append('scope', 'full refresh_token offline_access')

  window.location.href = authUrl.toString()
}
</script>
