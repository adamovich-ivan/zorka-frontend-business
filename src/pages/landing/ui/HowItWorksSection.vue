<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'
import Button from '@/shared/ui/Button.vue'

const steps = [
  {
    number: '1',
    title: 'Регистрация',
    description: 'Создайте аккаунт и добавьте информацию о салоне',
    time: '2 минуты'
  },
  {
    number: '2',
    title: 'Добавьте команду',
    description: 'Внесите мастеров и услуги',
    time: '5 минут'
  },
  {
    number: '3',
    title: 'Поделитесь ссылкой',
    description: 'Отправьте виджет онлайн записи клиентам',
    time: '3 минуты'
  }
]
</script>

<template>
  <section class="py-16 lg:py-24 bg-white">
    <Container>
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
          Начните работу за 10 минут
        </h2>
        <p class="text-lg text-gray-600">
          Простая настройка без технических знаний
        </p>
      </div>

      <!-- Steps Timeline -->
      <div class="max-w-4xl mx-auto">
        <div class="relative">
          <!-- Connection Line (hidden on mobile) -->
          <div
            class="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gray-200"
            aria-hidden="true"
          />

          <!-- Steps Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative">
            <div
              v-for="(step, index) in steps"
              :key="step.number"
              class="relative text-center"
            >
              <!-- Step Number Circle -->
              <div class="flex justify-center mb-4">
                <div
                  class="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                >
                  {{ step.number }}
                </div>
              </div>

              <!-- Step Content -->
              <h3 class="text-xl font-semibold text-gray-900 mb-2">
                {{ step.title }}
              </h3>
              <p class="text-gray-600 mb-2">{{ step.description }}</p>
              <p class="text-sm font-medium text-primary-600">{{ step.time }}</p>

              <!-- Arrow (hidden on last step and mobile) -->
              <div
                v-if="index < steps.length - 1"
                class="hidden lg:block absolute top-8 -right-4 text-gray-400"
                aria-hidden="true"
              >
                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Success Message -->
        <div class="mt-16 text-center">
          <div
            class="inline-flex items-center gap-3 px-6 py-4 bg-green-50 border border-green-200 rounded-xl"
          >
            <svg
              class="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span class="text-lg font-semibold text-gray-900">
              Готово! Можете начать принимать онлайн записи
            </span>
          </div>
        </div>

        <!-- CTA -->
        <div class="mt-12 text-center">
          <Button variant="primary" size="lg"> Начать бесплатно → </Button>
        </div>
      </div>
    </Container>
  </section>
</template>
