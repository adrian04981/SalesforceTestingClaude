import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getOAuthToken } from '@services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('sf_token') || null)
  const userEmail = ref<string | null>(localStorage.getItem('sf_user_email') || null)
  const instanceUrl = ref<string | null>(localStorage.getItem('sf_instance_url') || null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  async function loginWithCode(code: string) {
    isLoading.value = true
    error.value = null

    try {
      const accessToken = await getOAuthToken(code)
      token.value = accessToken
      localStorage.setItem('sf_token', accessToken)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error de autenticación'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function setUserInfo(email: string, instance: string) {
    userEmail.value = email
    instanceUrl.value = instance
    localStorage.setItem('sf_user_email', email)
    localStorage.setItem('sf_instance_url', instance)
  }

  function logout() {
    token.value = null
    userEmail.value = null
    instanceUrl.value = null
    localStorage.removeItem('sf_token')
    localStorage.removeItem('sf_user_email')
    localStorage.removeItem('sf_instance_url')
  }

  return {
    token,
    userEmail,
    instanceUrl,
    isAuthenticated,
    isLoading,
    error,
    loginWithCode,
    setUserInfo,
    logout,
  }
})
