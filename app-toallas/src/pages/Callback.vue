<template>
  <div class="min-h-screen flex items-center justify-center bg-blue-50">
    <div class="text-center">
      <div class="animate-spin text-4xl mb-4">⏳</div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Autenticando...</h1>
      <p class="text-gray-600">Por favor espera mientras se completa tu login</p>

      <div v-if="error" class="mt-6 alert alert-error max-w-md">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const error = ref('')

onMounted(async () => {
  try {
    const code = route.query.code as string
    const state = route.query.state as string

    if (!code) {
      error.value = 'Error: No se recibió código de autorización'
      setTimeout(() => router.push('/login'), 2000)
      return
    }

    // Login con el código
    await authStore.loginWithCode(code)

    // Redirigir al home
    router.push('/home')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error de autenticación'
    console.error('Callback error:', err)
    setTimeout(() => router.push('/login'), 3000)
  }
})
</script>
