<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'

const stats = [
  { label: 'Активных салонов', value: '500+' },
  { label: 'Записей ежемесячно', value: '50,000+' },
  { label: 'Довольных клиентов', value: '98%' }
]
</script>

<template>
  <section class="py-12 bg-gray-50">
    <Container>
      <div class="text-center">
        <p class="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-8">
          Нам доверяют ведущие салоны красоты
        </p>

        <div
          class="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12"
        >
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="flex flex-col items-center"
          >
            <div class="text-4xl lg:text-5xl font-bold text-primary-600">
              {{ stat.value }}
            </div>
            <div class="mt-2 text-sm text-gray-600">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>
