<template>
  <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex">
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="text-2xl font-bold text-blue-600">
              Zorka Business
            </router-link>
          </div>
          <div
            v-if="authStore.isAuthenticated"
            class="hidden sm:ml-6 sm:flex sm:space-x-8"
          >
            <RouterLink
              v-for="link in navLinks"
              :key="link.name"
              :to="{ name: link.name }"
              :class="[
                'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors',
                route.name === link.name
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              ]"
            >
              {{ link.label }}
            </RouterLink>
          </div>
        </div>

        <div class="flex items-center">
          <template v-if="authStore.isAuthenticated">
            <span class="text-gray-700 mr-4">{{ authStore.user?.name }}</span>
            <button
              @click="handleLogout"
              class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <router-link
              to="/login"
              class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Login
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/features/auth/model/store'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const navLinks = [
  { name: 'dashboard', label: 'Dashboard' },
  { name: 'employees', label: 'Employees' },
  { name: 'schedule', label: 'Schedule' },
  { name: 'bookings', label: 'Bookings' },
  { name: 'clients', label: 'Clients' },
  { name: 'services', label: 'Services' }
]

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>
