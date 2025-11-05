import { api } from '@/shared/services/api.ts'

const API_URL = '/roles'

export const rolesApi = {
  async getAll() {
    return api.get(API_URL)
  },

  async create(data) {
    return api.post(API_URL, data)
  },

  async getById(id) {
    return api.get(`${API_URL}/${id}`)
  },

  async update(id, data) {
    return api.put(`${API_URL}/${id}`, data)
  },

  async remove(id) {
    return api.delete(`${API_URL}/${id}`)
  }
}
