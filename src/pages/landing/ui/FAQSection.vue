<script setup lang="ts">
import { ref } from 'vue'
import Container from '@/shared/ui/Container.vue'

interface FAQ {
  question: string
  answer: string
  isOpen: boolean
}

const faqs = ref<FAQ[]>([
  {
    question: 'Сложно ли настроить систему?',
    answer:
      'Нет, настройка занимает всего 10 минут. Мы предоставляем видео-гайд и бесплатную поддержку на каждом этапе. Большинство салонов начинают принимать онлайн записи в тот же день.',
    isOpen: false
  },
  {
    question: 'Что если мои клиенты не привыкли записываться онлайн?',
    answer:
      'У вас остается возможность записывать клиентов вручную через CRM. Онлайн запись — это опция, а не требование. Практика показывает, что клиенты быстро привыкают к удобству онлайн записи.',
    isOpen: false
  },
  {
    question: 'Можно ли перенести данные из другой системы?',
    answer:
      'Да, мы поможем импортировать базу клиентов и историю записей бесплатно. Наша команда поддержки проведет вас через весь процесс миграции.',
    isOpen: false
  },
  {
    question: 'Как отменить подписку?',
    answer:
      'Вы можете отменить подписку в любой момент в один клик из личного кабинета. Никаких штрафов, скрытых платежей или долгих процедур отмены.',
    isOpen: false
  },
  {
    question: 'Есть ли мобильное приложение?',
    answer:
      'Да, доступны приложения для iOS и Android. Мастера могут работать прямо с телефона: просматривать расписание, подтверждать записи, добавлять заметки о клиентах.',
    isOpen: false
  },
  {
    question: 'Безопасны ли данные клиентов?',
    answer:
      'Все данные шифруются по стандарту SSL/TLS и хранятся на защищенных серверах в ЕС. Мы соблюдаем требования GDPR и не передаем данные третьим лицам.',
    isOpen: false
  }
])

const toggleFAQ = (index: number) => {
  faqs.value[index].isOpen = !faqs.value[index].isOpen
}
</script>

<template>
  <section class="py-16 lg:py-24 bg-white">
    <Container size="md">
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
          Часто задаваемые вопросы
        </h2>
        <p class="text-lg text-gray-600">
          Ответы на главные вопросы о Zorka CRM
        </p>
      </div>

      <!-- FAQ Accordion -->
      <div class="space-y-4">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200"
          :class="{ 'ring-2 ring-primary-500': faq.isOpen }"
        >
          <button
            class="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
            @click="toggleFAQ(index)"
          >
            <span class="text-lg font-semibold text-gray-900 pr-8">
              {{ faq.question }}
            </span>
            <svg
              class="h-5 w-5 text-gray-500 flex-shrink-0 transition-transform duration-200"
              :class="{ 'rotate-180': faq.isOpen }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <transition
            enter-active-class="transition-all duration-200 ease-out"
            enter-from-class="max-h-0 opacity-0"
            enter-to-class="max-h-96 opacity-100"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="max-h-96 opacity-100"
            leave-to-class="max-h-0 opacity-0"
          >
            <div v-show="faq.isOpen" class="overflow-hidden">
              <div class="px-6 pb-5 pt-2">
                <p class="text-gray-600 leading-relaxed">{{ faq.answer }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="mt-12 text-center">
        <p class="text-gray-600">
          Не нашли ответ на свой вопрос?
          <a href="mailto:support@zorka.app" class="text-primary-600 hover:text-primary-700 font-medium">
            Свяжитесь с нами
          </a>
        </p>
      </div>
    </Container>
  </section>
</template>
