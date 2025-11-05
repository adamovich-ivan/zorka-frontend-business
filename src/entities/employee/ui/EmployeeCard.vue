<template>
  <div class="bg-white shadow rounded-lg p-4">
    <div class="flex items-center">
      <div class="flex-shrink-0 h-12 w-12">
        <div class="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
          <span class="text-gray-600 font-bold">{{ initials }}</span>
        </div>
      </div>
      <div class="ml-4 flex-1">
        <h3 class="text-lg font-medium text-gray-900">{{ employee.name }}</h3>
        <p class="text-sm text-gray-500">{{ employee.position }}</p>
        <p class="text-sm text-gray-500">{{ employee.email }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Employee } from '../model/types'

const props = defineProps<{
  employee: Employee
}>()

const initials = computed(() => {
  return props.employee.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
})
</script>
