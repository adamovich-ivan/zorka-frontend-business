export interface Service {
  id: number
  name: string
  description: string
  duration: number  // minutes
  price: number
  category_id: number
  company_id: number
  created_at?: string
  updated_at?: string
}
