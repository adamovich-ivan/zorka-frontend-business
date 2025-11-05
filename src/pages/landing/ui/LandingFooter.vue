<script setup lang="ts">
import Container from '@/shared/ui/Container.vue'

const footerLinks = {
  product: [
    { name: 'Возможности', href: '#features' },
    { name: 'Тарифы', href: '#pricing' },
    { name: 'FAQ', href: '#faq' }
  ],
  company: [
    { name: 'О нас', href: '/about' },
    { name: 'Блог', href: '/blog' },
    { name: 'Контакты', href: '/contact' }
  ],
  support: [
    { name: 'Помощь', href: '/help' },
    { name: 'Документация', href: '/docs' },
    { name: 'Статус сервиса', href: '/status' }
  ],
  legal: [
    { name: 'Политика конфиденциальности', href: '/privacy' },
    { name: 'Условия использования', href: '/terms' }
  ]
}

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-gray-50 border-t border-gray-200">
    <Container>
      <div class="py-12 lg:py-16">
        <!-- Main Footer Content -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <!-- Product -->
          <div>
            <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Продукт
            </h3>
            <ul class="space-y-3">
              <li v-for="link in footerLinks.product" :key="link.name">
                <a :href="link.href" class="text-gray-600 hover:text-primary-600 transition-colors">
                  {{ link.name }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Компания
            </h3>
            <ul class="space-y-3">
              <li v-for="link in footerLinks.company" :key="link.name">
                <a :href="link.href" class="text-gray-600 hover:text-primary-600 transition-colors">
                  {{ link.name }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Поддержка
            </h3>
            <ul class="space-y-3">
              <li v-for="link in footerLinks.support" :key="link.name">
                <a :href="link.href" class="text-gray-600 hover:text-primary-600 transition-colors">
                  {{ link.name }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Logo & Description -->
          <div>
            <div class="flex items-center gap-2 mb-4">
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center"
              >
                <span class="text-white font-bold text-sm">Z</span>
              </div>
              <span class="text-lg font-bold text-gray-900">Zorka CRM</span>
            </div>
            <p class="text-sm text-gray-600">
              CRM для салонов красоты. Управляйте бизнесом эффективно.
            </p>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div
          class="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p class="text-sm text-gray-500">
            © {{ currentYear }} Zorka CRM. Все права защищены.
          </p>

          <!-- Legal Links -->
          <div class="flex gap-6">
            <a
              v-for="link in footerLinks.legal"
              :key="link.name"
              :href="link.href"
              class="text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              {{ link.name }}
            </a>
          </div>
        </div>
      </div>
    </Container>
  </footer>
</template>
