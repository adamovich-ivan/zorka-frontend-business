<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />

    <!-- Main content -->
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 sm:px-6 lg:px-8">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/entities/navbar/ui/Navbar.vue'
</script>
