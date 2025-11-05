<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'
import Card from '@/shared/ui/Card.vue'

const features = [
  {
    icon: '👥',
    title: 'Управление командой',
    description:
      'Добавляйте мастеров, назначайте услуги, отслеживайте загрузку. Каждый сотрудник видит только своё расписание.'
  },
  {
    icon: '📅',
    title: 'Онлайн запись 24/7',
    description:
      'Ваши клиенты записываются сами через сайт или виджет. Система автоматически проверяет доступность мастера.'
  },
  {
    icon: '📊',
    title: 'Аналитика и отчеты',
    description:
      'Выручка, популярные услуги, эффективность мастеров. Все данные в реальном времени на понятном дашборде.'
  },
  {
    icon: '💳',
    title: 'Платежи и финансы',
    description:
      'Принимайте оплату картой, наличными. Автоматический учет выручки и расходов.'
  },
  {
    icon: '📱',
    title: 'Автоматические напоминания',
    description:
      'SMS и email-уведомления клиентам за день до визита. Сокращает no-show на 70%.'
  },
  {
    icon: '🗂️',
    title: 'База клиентов',
    description:
      'История визитов, предпочтения, заметки. Превращайте разовых клиентов в постоянных.'
  }
]
</script>

<template>
  <section class="py-16 lg:py-24 bg-gray-50">
    <Container>
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
          Всё необходимое для управления салоном
        </h2>
        <p class="text-lg text-gray-600">
          Полноценная CRM-система, созданная специально для бизнеса красоты
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card
          v-for="feature in features"
          :key="feature.title"
          :hover="true"
        >
          <div class="text-4xl mb-4">{{ feature.icon }}</div>
          <h3 class="text-xl font-semibold text-gray-900 mb-3">{{ feature.title }}</h3>
          <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
        </Card>
      </div>
    </Container>
  </section>
</template>
