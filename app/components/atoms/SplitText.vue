<template>
  <component :is="as" :aria-label="lines.join(' ')">
    <span
      v-for="(line, i) in lines"
      :key="i"
      class="line-mask"
      aria-hidden="true"
    >
      <span :class="accentIndex === i ? accentClass : undefined" :style="{ '--d': `${delay + i * stagger}s` }">{{ line }}</span>
    </span>
  </component>
</template>

<script setup lang="ts">
// Split headline reveal: each visual line rises out of its own mask on load.
// Screen readers get the whole sentence from aria-label on the heading.
withDefaults(defineProps<{
  lines: string[]
  as?: string
  delay?: number
  stagger?: number
  accentIndex?: number
  accentClass?: string
}>(), {
  as: 'h1',
  delay: 0.1,
  stagger: 0.12,
  accentIndex: -1,
  accentClass: '',
})
</script>
