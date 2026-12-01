<template>
  <NuxtLink :to="to" class="draw-line font-body text-[15px] font-medium py-2 transition-colors duration-150" :class="linkClass" :aria-current="active ? 'page' : undefined">
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  to: string
  active?: boolean
  light?: boolean
}>(), {
  active: false,
  light: false,
})

// light: over the hero photograph or the chocolate ground
const linkClass = computed(() => props.light
  ? (props.active ? 'text-white' : 'text-white/80 hover:text-white')
  : (props.active ? 'text-ink' : 'text-muted hover:text-ink'))
</script>
