<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'
import Card from '@/shared/ui/Card.vue'
import Button from '@/shared/ui/Button.vue'

const plans = [
  {
    name: 'Starter',
    price: 'Бесплатно',
    period: 'навсегда',
    description: 'Для небольших салонов',
    features: [
      'До 2 мастеров',
      'До 100 записей/месяц',
      'Онлайн запись 24/7',
      'Базовая аналитика',
      'База клиентов',
      'Техническая поддержка'
    ],
    cta: 'Начать бесплатно',
    highlighted: false
  },
  {
    name: 'Professional',
    price: '₽4,990',
    period: '/месяц',
    description: 'Для растущего бизнеса',
    features: [
      'Неограниченно мастеров',
      'Неограниченно записей',
      'SMS/Email напоминания',
      'Полная аналитика',
      'Онлайн платежи',
      'Мобильное приложение',
      'Приоритетная поддержка',
      'Экспорт данных'
    ],
    cta: 'Попробовать 14 дней бесплатно',
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: 'Индивидуально',
    period: '',
    description: 'Для сетей салонов',
    features: [
      'Несколько филиалов',
      'API интеграции',
      'Персональный менеджер',
      'Custom брендинг',
      'Обучение команды',
      'SLA 99.9%'
    ],
    cta: 'Связаться с нами',
    highlighted: false
  }
]

const includedFeatures = [
  'Неограниченная база клиентов',
  'Мобильное приложение',
  'Техническая поддержка',
  'Безопасное хранение данных'
]
</script>

<template>
  <section class="py-16 lg:py-24 bg-gray-50">
    <Container>
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
          Прозрачные тарифы без скрытых платежей
        </h2>
        <p class="text-lg text-gray-600">
          Выберите тариф, который подходит вашему бизнесу
        </p>
      </div>

      <!-- Pricing Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
        <div
          v-for="plan in plans"
          :key="plan.name"
          :class="[
            'relative',
            plan.highlighted ? 'lg:-mt-4 lg:mb-4' : ''
          ]"
        >
          <!-- Recommended Badge -->
          <div
            v-if="plan.highlighted"
            class="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
          >
            <span
              class="inline-flex px-4 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg"
            >
              Рекомендуем
            </span>
          </div>

          <Card
            :padding="'lg'"
            :class="[
              plan.highlighted
                ? 'border-2 border-primary-500 shadow-xl'
                : ''
            ]"
          >
            <!-- Plan Header -->
            <div class="text-center mb-6">
              <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ plan.name }}</h3>
              <p class="text-sm text-gray-600 mb-4">{{ plan.description }}</p>
              <div class="flex items-baseline justify-center gap-1">
                <span class="text-4xl font-bold text-gray-900">{{ plan.price }}</span>
                <span v-if="plan.period" class="text-gray-600">{{ plan.period }}</span>
              </div>
            </div>

            <!-- Features List -->
            <ul class="space-y-3 mb-8">
              <li
                v-for="feature in plan.features"
                :key="feature"
                class="flex items-start gap-3"
              >
                <svg
                  class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span class="text-gray-700">{{ feature }}</span>
              </li>
            </ul>

            <!-- CTA Button -->
            <Button
              :variant="plan.highlighted ? 'primary' : 'secondary'"
              class="w-full"
            >
              {{ plan.cta }}
            </Button>
          </Card>
        </div>
      </div>

      <!-- Included Features -->
      <div class="text-center max-w-3xl mx-auto">
        <p class="text-lg font-semibold text-gray-900 mb-4">Все тарифы включают:</p>
        <div class="flex flex-wrap justify-center gap-6">
          <span
            v-for="feature in includedFeatures"
            :key="feature"
            class="flex items-center gap-2 text-gray-600"
          >
            <svg class="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            {{ feature }}
          </span>
        </div>
      </div>
    </Container>
  </section>
</template>
