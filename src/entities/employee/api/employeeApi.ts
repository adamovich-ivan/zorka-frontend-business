import api from '@/shared/services/api'
import type { Employee } from '../model/types'

export const employeeApi = {
  async getAll(): Promise<Employee[]> {
    const { data } = await api.get('/vue/account/employees')
    return data
  },

  async getById(id: number): Promise<Employee> {
    const { data } = await api.get(`/vue/account/employees/${id}`)
    return data
  },

  async create(employee: Partial<Employee>): Promise<Employee> {
    const { data } = await api.post('/vue/account/employees', employee)
    return data
  },

  async update(id: number, employee: Partial<Employee>): Promise<Employee> {
    const { data } = await api.put(`/vue/account/employees/${id}`, employee)
    return data
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/vue/account/employees/${id}`)
  }
}
