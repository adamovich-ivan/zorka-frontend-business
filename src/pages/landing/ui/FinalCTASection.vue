<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'
import Button from '@/shared/ui/Button.vue'
</script>

<template>
  <section class="relative py-20 lg:py-28 overflow-hidden">
    <!-- Background Gradient -->
    <div
      class="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900"
      aria-hidden="true"
    />

    <!-- Dot Pattern Overlay -->
    <div class="absolute inset-0 opacity-10" aria-hidden="true">
      <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    </div>

    <Container class="relative">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Heading -->
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Готовы управлять салоном красоты как профессионал?
        </h2>

        <!-- Subheading -->
        <p class="text-lg sm:text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Присоединяйтесь к <strong class="text-white">500+ салонам</strong>, которые
          экономят время и увеличивают выручку с Zorka
        </p>

        <!-- CTA Button -->
        <div class="mb-8">
          <Button
            variant="primary"
            size="lg"
            class="!bg-white !text-primary-600 hover:!bg-gray-50 shadow-2xl"
          >
            Начать бесплатно — 14 дней бесплатно →
          </Button>
        </div>

        <!-- Trust Indicators -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-primary-200"
        >
          <span class="flex items-center gap-2">
            <svg
              class="h-5 w-5 text-green-400"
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
            Без кредитной карты
          </span>
          <span class="flex items-center gap-2">
            <svg
              class="h-5 w-5 text-green-400"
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
            Настройка за 10 минут
          </span>
          <span class="flex items-center gap-2">
            <svg
              class="h-5 w-5 text-green-400"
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
            Поддержка 24/7
          </span>
        </div>
      </div>
    </Container>
  </section>
</template>
