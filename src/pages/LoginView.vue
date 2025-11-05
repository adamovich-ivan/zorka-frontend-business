<template>
  <div class="min-h-screen bg-white">
    <!-- Mobile Header - Only visible on mobile/tablet -->
    <div class="lg:hidden">
      <header class="bg-white border-b border-gray-200">
        <div class="container mx-auto px-4 py-4">
          <router-link to="/" class="flex-shrink-0">
            <img
              src="@/shared/assets/logo.svg"
              alt="Zorka"
              class="h-8"
            />
          </router-link>
        </div>
      </header>
    </div>

    <!-- Main Content Container -->
    <div class="px-5 py-5 lg:p-0 min-h-screen">
      <div class="flex justify-center">
        <!-- Left Sidebar - Desktop only -->
        <div
          class="hidden lg:flex lg:w-5/12 xl:w-4/12 p-12 xl:p-7 fixed left-0 top-0 h-screen overflow-y-hidden flex-col"
        >
          <div class="flex flex-col w-full h-full p-16 bg-gray-100 rounded-3xl">
            <!-- Logo -->
            <router-link to="/" class="block">
              <img
                src="@/shared/assets/logo.svg"
                alt="Zorka"
                class="w-auto h-10"
              />
            </router-link>

            <!-- Title -->
            <div class="mt-10 xl:mt-20">
              <h1 class="text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Управляйте вашим бизнесом эффективно!
              </h1>
            </div>

            <!-- Description -->
            <div class="mt-10 xl:mt-20">
              <p class="text-lg text-gray-600 leading-relaxed">
                CRM-система для салонов красоты и велнес-центров. Управление сотрудниками, расписанием и клиентами в одном месте.
              </p>
            </div>

            <!-- Bottom Image -->
            <div class="mt-auto mx-auto">
              <div class="w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <span class="text-gray-400">Illustration placeholder</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content Area -->
        <div
          class="w-full md:w-9/12 lg:w-7/12 lg:ml-auto border-l-0 lg:border-l lg:border-gray-200 min-h-screen flex flex-col justify-center py-6 lg:py-12 px-4 lg:px-16 relative"
        >
          <div class="w-full max-w-xl mx-auto lg:mx-0">
            <div class="mb-8">
              <!-- Mobile Logo - only visible on mobile -->
              <div class="lg:hidden mb-8">
                <router-link to="/" class="block">
                  <img
                    src="@/shared/assets/logo.svg"
                    alt="Zorka"
                    class="h-10"
                  />
                </router-link>
              </div>

              <h2 class="text-3xl font-bold text-gray-900 mb-2">
                Вход в систему
              </h2>
              <p class="text-gray-600">
                Войдите в свой аккаунт для доступа к панели управления
              </p>
            </div>

            <!-- Login Form -->
            <LoginForm />

            <div class="mt-6 text-center">
              <p class="text-gray-600">
                Нет аккаунта?
                <router-link
                  to="/register"
                  class="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                >
                  Зарегистрироваться
                </router-link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import LoginForm from '@/features/auth/ui/LoginForm.vue'
</script>

<style scoped>
.rounded-3xl {
  border-radius: 1.5rem;
}
</style>
