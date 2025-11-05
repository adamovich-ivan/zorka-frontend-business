<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'

const problems = [
  {
    title: 'Пропущенные звонки',
    description: 'Клиенты не могут дозвониться в рабочее время'
  },
  {
    title: 'Забытые записи',
    description: '30% клиентов не приходят на услугу'
  },
  {
    title: 'Неэффективное расписание',
    description: 'Мастера простаивают между клиентами'
  },
  {
    title: 'Отсутствие аналитики',
    description: 'Вы не знаете реальную прибыль'
  }
]

const solutions = [
  {
    icon: '📅',
    title: 'Онлайн запись 24/7',
    description: 'Клиенты записываются сами, даже ночью'
  },
  {
    icon: '📱',
    title: 'Автоматические напоминания',
    description: 'SMS/email за день до визита снижают no-show на 70%'
  },
  {
    icon: '🎯',
    title: 'Умное планирование',
    description: 'Система сама оптимизирует загрузку мастеров'
  },
  {
    icon: '📊',
    title: 'Аналитика в реальном времени',
    description: 'Видите выручку, популярные услуги, эффективность'
  }
]
</script>

<template>
  <section class="py-16 lg:py-24 bg-white">
    <Container>
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h5 class="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
          Преимущества
        </h5>
        <h2 class="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
          Знакомая ситуация?
        </h2>
        <p class="text-lg text-gray-600">
          Вы теряете деньги каждый день из-за:
        </p>
      </div>

      <!-- Problems Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        <div
          v-for="problem in problems"
          :key="problem.title"
          class="p-6 rounded-xl bg-red-50 border border-red-100"
        >
          <div class="flex items-start gap-3">
            <svg
              class="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            <div>
              <h3 class="font-semibold text-gray-900 mb-1">{{ problem.title }}</h3>
              <p class="text-sm text-gray-600">{{ problem.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Solutions Header -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Zorka решает это автоматически
        </h2>
      </div>

      <!-- Solutions Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div
          v-for="solution in solutions"
          :key="solution.title"
          class="flex gap-4"
        >
          <div
            class="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl"
          >
            {{ solution.icon }}
          </div>
          <div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ solution.title }}</h3>
            <p class="text-gray-600">{{ solution.description }}</p>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>
