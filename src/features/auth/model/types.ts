export interface User {
  id: number
  name: string
  email: string
  phone?: string
}

export interface Company {
  id: number
  name: string
  description?: string
  address?: string
  phone: string
  user_id: number
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: User
  company?: Company
}
