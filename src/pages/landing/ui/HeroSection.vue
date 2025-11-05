<script setup lang="ts">
import Button from '@/shared/ui/Button.vue'
import Container from '@/shared/ui/Container.vue'

const handleGetStarted = () => {
  // Navigate to registration
  window.location.href = '/register'
}

const handleViewDemo = () => {
  // Navigate to demo
  window.location.href = '/demo'
}
</script>

<template>
  <section class="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
    <Container>
      <div class="mx-auto max-w-4xl text-center">
        <!-- Hero Heading -->
        <h1
          class="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
        >
          Управляйте салоном красоты
          <span class="block text-primary-600 mt-2">
            без хаоса и бумажных записей
          </span>
        </h1>

        <!-- Hero Subheading -->
        <p class="mt-6 text-lg sm:text-xl leading-8 text-gray-600 max-w-3xl mx-auto">
          CRM-система, которая экономит <strong>15+ часов в неделю</strong> и увеличивает
          выручку на <strong>30%</strong>
        </p>

        <!-- CTA Buttons -->
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" @click="handleGetStarted">
            Начать бесплатно →
          </Button>
          <Button variant="secondary" size="lg" @click="handleViewDemo">
            Посмотреть демо
          </Button>
        </div>

        <!-- Trust Indicators -->
        <div
          class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500"
        >
          <span class="flex items-center gap-2">
            <svg
              class="h-5 w-5 text-green-500"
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
              class="h-5 w-5 text-green-500"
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
            14 дней бесплатно
          </span>
          <span class="flex items-center gap-2">
            <svg
              class="h-5 w-5 text-green-500"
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
        </div>
      </div>

      <!-- Dashboard Preview (Placeholder) -->
      <div class="relative mt-16 lg:mt-20">
        <div class="relative mx-auto max-w-6xl">
          <!-- Background glow effect -->
          <div
            class="absolute inset-0 -z-10 bg-gradient-to-tr from-primary-100 to-accent-100 rounded-2xl blur-3xl opacity-30"
          />

          <!-- Screenshot placeholder -->
          <div
            class="rounded-2xl bg-gradient-to-tr from-primary-50 to-accent-50 p-2 shadow-2xl ring-1 ring-gray-900/10"
          >
            <div class="aspect-[16/10] rounded-xl bg-white/50 backdrop-blur-sm p-8">
              <div class="h-full w-full flex items-center justify-center text-gray-400">
                <!-- Placeholder for dashboard screenshot -->
                <div class="text-center">
                  <svg
                    class="mx-auto h-16 w-16 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <p class="text-lg font-medium">Zorka CRM Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>
