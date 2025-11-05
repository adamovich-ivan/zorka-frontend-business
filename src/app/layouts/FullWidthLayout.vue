<template>
  <div class="min-h-screen">
    <Navbar />

    <!-- Full width content without max-width constraints -->
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/entities/navbar/ui/Navbar.vue'
</script>
