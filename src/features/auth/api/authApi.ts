import api from '@/shared/services/api'
import type { LoginCredentials, AuthResponse } from '../model/types'

export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post('/login', credentials)
    return data
  },

  async logout(): Promise<void> {
    await api.post('/logout')
  },

  async getCurrentUser(): Promise<any> {
    const { data } = await api.get('/user')
    return data
  }
}
