import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, Company, LoginCredentials } from './types'
import { authApi } from '../api/authApi'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const company = ref<Company | null>(null)
  const token = ref<string | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  async function login(credentials: LoginCredentials) {
    loading.value = true
    error.value = null

    try {
      const response = await authApi.login(credentials)
      token.value = response.token
      user.value = response.user
      company.value = response.company || null

      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      if (response.company) {
        localStorage.setItem('company', JSON.stringify(response.company))
      }

      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    loading.value = true

    try {
      if (token.value) {
        await authApi.logout()
      }
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      user.value = null
      company.value = null
      token.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('company')
      loading.value = false
    }
  }

  function checkAuth() {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    const storedCompany = localStorage.getItem('company')

    if (storedToken && storedUser) {
      token.value = storedToken
      try {
        user.value = JSON.parse(storedUser)
        if (storedCompany) {
          company.value = JSON.parse(storedCompany)
        }
      } catch (err) {
        console.error('Failed to parse stored data:', err)
        logout()
      }
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    user,
    company,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    checkAuth,
    clearError
  }
})
