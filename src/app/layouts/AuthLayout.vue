<template>
  <div class="bg-gray-100 h-full">
    <!-- Navbar -->
    <Navbar />

    <!-- Page Content -->
    <RouterView />
  </div>
</template>

<script setup>
  import Navbar from '@/entities/navbar/ui/Navbar.vue'
</script>
