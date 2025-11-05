<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'xl'
})

const sizeClasses = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1280px]',
  full: 'max-w-full'
}
</script>

<template>
  <div :class="['mx-auto px-4 sm:px-6 lg:px-8', sizeClasses[size]]">
    <slot />
  </div>
</template>
