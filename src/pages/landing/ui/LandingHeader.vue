<script setup lang="ts">
import { ref } from 'vue'
import Container from '@/shared/ui/Container.vue'
import Button from '@/shared/ui/Button.vue'

const mobileMenuOpen = ref(false)

const navigation = [
  { name: 'Возможности', href: '#features' },
  { name: 'Тарифы', href: '#pricing' },
  { name: 'FAQ', href: '#faq' }
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
    <Container>
      <nav class="flex items-center justify-between py-4">
        <!-- Logo -->
        <div class="flex items-center gap-2">
          <div
            class="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center"
          >
            <span class="text-white font-bold text-xl">Z</span>
          </div>
          <span class="text-xl font-bold text-gray-900">Zorka CRM</span>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <a
            v-for="item in navigation"
            :key="item.name"
            :href="item.href"
            class="text-gray-700 hover:text-primary-600 font-medium transition-colors"
          >
            {{ item.name }}
          </a>
        </div>

        <!-- Desktop CTA -->
        <div class="hidden md:flex items-center gap-4">
          <Button variant="ghost" as="a" href="/login"> Войти </Button>
          <Button variant="primary" as="a" href="/register"> Начать бесплатно </Button>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden p-2 text-gray-700"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!mobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </nav>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="max-h-0 opacity-0"
        enter-to-class="max-h-96 opacity-100"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="max-h-96 opacity-100"
        leave-to-class="max-h-0 opacity-0"
      >
        <div v-show="mobileMenuOpen" class="md:hidden overflow-hidden border-t border-gray-200">
          <div class="py-4 space-y-4">
            <a
              v-for="item in navigation"
              :key="item.name"
              :href="item.href"
              class="block text-gray-700 hover:text-primary-600 font-medium"
              @click="mobileMenuOpen = false"
            >
              {{ item.name }}
            </a>
            <div class="pt-4 border-t border-gray-200 space-y-2">
              <Button variant="ghost" as="a" href="/login" class="w-full"> Войти </Button>
              <Button variant="primary" as="a" href="/register" class="w-full">
                Начать бесплатно
              </Button>
            </div>
          </div>
        </div>
      </transition>
    </Container>
  </header>
</template>
