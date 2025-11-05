<script setup lang="ts">
interface Props {
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  hover: false,
  padding: 'md'
})

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6 lg:p-8',
  lg: 'p-8 lg:p-10'
}

const baseClasses = 'bg-white rounded-xl border border-gray-200 transition-all duration-200'
const hoverClasses = props.hover ? 'hover:-translate-y-1 hover:shadow-lg' : ''
</script>

<template>
  <div :class="[baseClasses, hoverClasses, paddingClasses[padding]]">
    <slot />
  </div>
</template>
