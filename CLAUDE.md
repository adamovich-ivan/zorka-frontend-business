# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Frontend Business** - CRM веб-приложение Zorka.app для владельцев салонов/велнес-центров. Управление сотрудниками, расписаниями, бронированиями, клиентами и услугами.

**Tech Stack**: Vue 3 + TypeScript + Vite + Pinia + FSD Architecture + ESLint

**Связанные проекты**:
- `../backend` - Laravel API (REST API для всех фронтендов)
- `../frontend_client` - Vue 3 клиентское приложение (бронирование для пользователей)

## Project Status

**ВАЖНО**: Проект использует **FSD (Feature-Sliced Design) архитектуру** с первого дня.

**Реализовано** ✅:
- FSD структура (app, pages, features, entities, shared)
- Build tooling (Vite + TypeScript)
- Testing setup (Vitest)
- Code quality (ESLint + Prettier + EditorConfig)
- Router настроен в `app/router/` (пустые routes)
- Pinia store в `shared/store/` (placeholder)

**Требует реализации** ✗:
- Layouts (AuthLayout, MainLayout)
- Pages (Dashboard, Employees, Schedule, etc)
- Features (Auth, EmployeeManagement, BookingManagement, etc)
- Entities (Employee, Service, Client, Booking)
- API integration
- UI components

## Development Commands

```bash
# Install & Run
npm install
npm run dev              # http://localhost:5173

# Build & Type Check
npm run build           # Production build
npm run type-check      # TypeScript validation

# Code Quality
npm run lint            # ESLint with auto-fix
npm run format          # Prettier formatting

# Testing
npm run test:unit       # Vitest unit tests
```

## FSD Architecture

### Layer Structure

```
src/
├── app/                    # Инициализация приложения
│   ├── layouts/           # Layout компоненты (создать)
│   ├── providers/         # Глобальные провайдеры (создать)
│   └── router/            # Конфигурация роутинга ✓
│       └── index.ts       # Router (empty routes)
├── pages/                  # Страницы-контейнеры (создать)
├── features/               # Бизнес-фичи (создать)
├── entities/               # Доменные сущности (создать)
└── shared/                 # Переиспользуемый код
    ├── api/               # API клиенты (создать)
    ├── ui/                # UI компоненты (создать)
    ├── lib/               # Утилиты (создать)
    ├── config/            # Конфигурация (создать)
    ├── services/          # Сервисы (создать)
    └── store/             # Pinia stores ✓
        └── counter.ts     # Placeholder store
```

**Статус**: FSD структура создана, но большинство слоёв пустые.

### FSD Layers Explained

**app/** - Инициализация и глобальные настройки
- `layouts/` - Layout компоненты (AuthLayout, MainLayout)
- `providers/` - Providers (i18n, theme, etc)
- `router/` - Конфигурация Vue Router

**pages/** - Страницы-контейнеры для routes
- Каждая страница композирует features и entities

**features/** - Бизнес-фичи с пользовательским взаимодействием
- `auth/` - Авторизация
- `employee-management/` - Управление сотрудниками
- `booking-management/` - Управление бронированиями
- `schedule-management/` - Управление расписанием
- etc.

**entities/** - Доменные сущности
- `employee/` - Сотрудник
- `service/` - Услуга
- `client/` - Клиент
- `booking/` - Бронирование

**shared/** - Переиспользуемый код без бизнес-логики
- `api/` - HTTP клиенты
- `ui/` - Общие UI компоненты (Button, Input, Modal, etc)
- `lib/` - Утилиты (formatDate, validators, etc)
- `config/` - Конфигурация
- `services/` - Сервисы (api instance, echo, etc)
- `store/` - Глобальные Pinia stores

**Reference**: См. `../frontend_client` для примера реализованной FSD.

## Router Configuration

**File**: `src/app/router/index.ts`

**Current**: Пустой массив routes.

**Recommended Routes**:

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Layouts (нужно создать в app/layouts/)
import MainLayout from '@/app/layouts/MainLayout.vue'
import AuthLayout from '@/app/layouts/AuthLayout.vue'

const routes: RouteRecordRaw[] = [
  // Auth
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/LoginView.vue'),
    meta: { layout: AuthLayout, requiresAuth: false }
  },

  // Main
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/pages/DashboardView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/employees',
    name: 'employees',
    component: () => import('@/pages/EmployeesView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/schedule',
    name: 'schedule',
    component: () => import('@/pages/ScheduleView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/bookings',
    name: 'bookings',
    component: () => import('@/pages/BookingsView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/clients',
    name: 'clients',
    component: () => import('@/pages/ClientsView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/pages/ServicesView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/analytics',
    name: 'analytics',
    component: () => import('@/pages/AnalyticsView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@/pages/SettingsView.vue'),
    meta: { layout: MainLayout, requiresAuth: true }
  },

  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Auth guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('token')
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  } else if (to.name === 'login' && isAuthenticated) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
```

## State Management (Pinia)

### Current Store

**File**: `src/shared/store/counter.ts` (placeholder)

```typescript
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }
  return { count, doubleCount, increment }
})
```

### Recommended Store Structure

**Auth Store** (`features/auth/model/store.ts`):
```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User, Company } from './types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const company = ref<Company | null>(null)
  const token = ref<string | null>(null)

  async function login(email: string, password: string) {
    // API call
  }

  function logout() {
    user.value = null
    company.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  return { user, company, token, login, logout }
})
```

**Entity Stores** (`entities/[name]/model/store.ts`):
```typescript
// entities/employee/model/store.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Employee } from './types'

export const useEmployeeStore = defineStore('employee', () => {
  const employees = ref<Employee[]>([])
  const loading = ref(false)

  async function fetchEmployees() {
    loading.value = true
    // API call
    loading.value = false
  }

  return { employees, loading, fetchEmployees }
})
```

## API Integration

### Backend Endpoints

API в `../backend` (Laravel).

**Base URL**: `.env` → `VITE_BACKEND_API_URL=http://localhost/api/v1`

**CRM API** (`/api/vue/account/*`):
- `POST /api/login` - Auth
- `GET /api/vue/account/company` - Данные компании
- `GET /api/vue/account/employees` - Employees
- `POST /api/vue/account/employees` - Create employee
- `PUT /api/vue/account/employees/:id` - Update employee
- `DELETE /api/vue/account/employees/:id` - Delete employee
- `GET /api/vue/account/services` - Services
- `GET /api/vue/account/clients` - Clients
- `GET /api/vue/account/visits` - Bookings/visits
- `POST /api/vue/account/visits/approve/:id` - Approve booking
- `POST /api/vue/account/visits/deny/:id` - Deny booking
- `GET /api/vue/account/working-hours` - Schedule
- `PUT /api/vue/account/working-hours` - Update schedule
- `GET /api/vue/account/settings` - Settings

### API Client Setup

**Create** `src/shared/services/api.ts`:

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL || 'http://localhost/api/v1',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

### API Module Pattern

**Entity API** (`entities/[name]/api/`):

```typescript
// entities/employee/api/employeeApi.ts
import api from '@/shared/services/api'
import type { Employee } from '../model/types'

export const employeeApi = {
  async getAll(): Promise<Employee[]> {
    const { data } = await api.get('/vue/account/employees')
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
```

## TypeScript Types

### Entity Types

```typescript
// entities/employee/model/types.ts
export interface Employee {
  id: number
  name: string
  email: string
  phone: string
  position: string
  services: number[]
  avatar?: string
  company_id: number
}

// entities/service/model/types.ts
export interface Service {
  id: number
  name: string
  description: string
  duration: number  // minutes
  price: number
  category_id: number
  company_id: number
}

// entities/booking/model/types.ts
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

// entities/client/model/types.ts
export interface Client {
  id: number
  name: string
  phone: string
  email?: string
  company_id: number
}

// features/auth/model/types.ts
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
```

## Code Quality (ESLint + Prettier)

**Advantage**: Лучший tooling setup чем в `frontend_client`!

- ✅ ESLint 9 (flat config)
- ✅ Vue + TypeScript rules
- ✅ Vitest ESLint plugin
- ✅ Auto-fix on save
- ✅ EditorConfig support
- ✅ Prettier integration

**Usage**:
```bash
npm run lint    # Auto-fix issues
npm run format  # Format code
```

**VSCode**: Auto-fix и format on save включены в `.vscode/settings.json`

## Testing (Vitest)

**Current**: 1 placeholder test in `src/__tests__/App.spec.ts`

**Recommended Structure**:
```
src/
├── features/[feature]/
│   └── __tests__/
│       ├── [Feature].spec.ts
│       └── store.spec.ts
├── entities/[entity]/
│   └── __tests__/
│       └── [Entity].spec.ts
└── shared/
    └── __tests__/
        └── utils.spec.ts
```

**Component Test Example**:
```typescript
import { mount } from '@vue/test-utils'
import EmployeeCard from '@/entities/employee/ui/EmployeeCard.vue'

describe('EmployeeCard', () => {
  it('displays employee name', () => {
    const wrapper = mount(EmployeeCard, {
      props: {
        employee: { id: 1, name: 'John Doe', position: 'Stylist' }
      }
    })
    expect(wrapper.text()).toContain('John Doe')
  })
})
```

## UI Framework

**Recommended Options**:

1. **Tailwind CSS** + **Headless UI** (рекомендуется)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npm install @headlessui/vue
   npx tailwindcss init -p
   ```

2. **PrimeVue** (enterprise components)
   ```bash
   npm install primevue primeicons
   ```

3. **Element Plus** (популярная библиотека)
   ```bash
   npm install element-plus
   ```

## Real-Time Updates (WebSockets)

Backend поддерживает Laravel WebSockets для real-time обновлений.

```bash
npm install laravel-echo pusher-js
```

**Setup** (`shared/services/echo.ts`):
```typescript
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

window.Pusher = Pusher

const echo = new Echo({
  broadcaster: 'pusher',
  key: import.meta.env.VITE_PUSHER_APP_KEY,
  wsHost: import.meta.env.VITE_PUSHER_HOST,
  wsPort: import.meta.env.VITE_PUSHER_PORT ?? 6001,
  wssPort: import.meta.env.VITE_PUSHER_PORT ?? 6001,
  forceTLS: false,
  enabledTransports: ['ws', 'wss'],
  authEndpoint: `${import.meta.env.VITE_BACKEND_API_URL}/broadcasting/auth`,
  auth: {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  }
})

export default echo
```

**Usage**:
```typescript
import echo from '@/shared/services/echo'

// Subscribe to company's bookings channel
echo.private(`visit.${companyId}`)
  .listen('BookingVisitByUser', (event) => {
    console.log('New booking:', event)
    // Refresh bookings list
  })
  .listen('BookingApproved', (event) => {
    console.log('Booking approved:', event)
  })
```

## Environment Variables

Создайте `.env`:

```bash
# Backend API
VITE_BACKEND_API_URL=http://localhost/api/v1

# WebSockets (optional)
VITE_PUSHER_APP_KEY=your-key
VITE_PUSHER_HOST=localhost
VITE_PUSHER_PORT=6001

# App
VITE_APP_NAME=Zorka CRM
```

## Development Workflow

### Creating a New Feature

```bash
# 1. Create feature structure
mkdir -p src/features/my-feature/{model,ui,api}
touch src/features/my-feature/model/{store.ts,types.ts}
touch src/features/my-feature/ui/MyFeature.vue
touch src/features/my-feature/api/myFeatureApi.ts

# 2. Implement store, UI, API
# 3. Use in pages
```

### Creating an Entity

```bash
# 1. Create entity structure
mkdir -p src/entities/my-entity/{model,ui,api}
touch src/entities/my-entity/model/{types.ts,store.ts}
touch src/entities/my-entity/ui/MyEntityCard.vue
touch src/entities/my-entity/api/myEntityApi.ts

# 2. Define TypeScript types
# 3. Create API module
# 4. Create UI components
```

### Creating a Page

```bash
# 1. Create page component
touch src/pages/MyPageView.vue

# 2. Add route in src/app/router/index.ts
# 3. Compose features and entities in page
```

## Next Steps (Priority)

### Phase 1: Foundation (Week 1)
1. ✅ FSD structure (уже создана)
2. Создать API client (`shared/services/api.ts`)
3. Создать layouts (`app/layouts/MainLayout.vue`, `AuthLayout.vue`)
4. Создать auth feature (`features/auth/`)
5. Добавить routes с auth guards
6. Установить UI библиотеку (Tailwind)

### Phase 2: Core Entities (Week 2)
7. Создать entities:
   - `entities/employee/` (types, API, store, UI)
   - `entities/service/`
   - `entities/client/`
   - `entities/booking/`
8. Создать shared UI компоненты (`shared/ui/`)

### Phase 3: Features & Pages (Weeks 3-4)
9. Создать features:
   - `features/employee-management/`
   - `features/booking-management/`
   - `features/schedule-management/`
   - `features/client-management/`
10. Создать pages:
    - DashboardView
    - EmployeesView
    - ScheduleView
    - BookingsView
    - ClientsView
    - ServicesView
    - AnalyticsView

### Phase 4: Real-Time & Polish (Month 2)
11. Setup WebSockets (Laravel Echo)
12. Add E2E testing (Playwright)
13. Increase test coverage (80%+)
14. i18n if needed
15. Analytics integration

## Important Notes

- **FSD Architecture**: Уже применена, следуйте структуре
- **No Frontend in Backend**: Все UI только в этом проекте
- **API Contract**: Backend (`../backend`) - источник истины для API
- **Better Tooling**: ESLint + Prettier настроены отлично
- **TypeScript**: Используйте типизацию везде
- **Testing**: Пишите тесты для stores и components

## Related Projects

- `../backend` - Laravel API бэкенд
- `../frontend_client` - Vue 3 клиентское приложение (FSD reference)

## Resources

- [Vue 3](https://vuejs.org/)
- [FSD Methodology](https://feature-sliced.design/)
- [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Vitest](https://vitest.dev/)
- [TypeScript](https://www.typescriptlang.org/)
