export interface Visit {
  id: number
  client_id: number
  employee_id: number
  service_id: number
  company_id: number
  visit_date: string
  visit_time: string
  status: VisitStatus
  created_at: string
  updated_at?: string
}

export enum VisitStatus {
  WAITING_APPROVAL = 0,
  REGISTERED = 1,
  REGISTERED_BY_COMPANY = 2,
  VISITED = 3,
  CANCELED_BY_USER = 4,
  CANCELED_BY_COMPANY = 5,
  REJECTED = 6,
  APPROVED = 7
}
