<template>
  <component :is="layoutComponent">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const layoutComponent = computed<Component | string>(() => {
  const layout = route.meta.layout as Component | undefined
  return layout ?? 'div'
})
</script>
