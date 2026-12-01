<template>
  <component
    :is="tag"
    :type="tag === 'button' ? type : undefined"
    :href="href"
    :to="to"
    :class="classes"
    :disabled="disabled"
  >
    <AtomsIcon v-if="icon && iconPosition === 'left'" :name="icon" size="sm" />
    <slot />
    <AtomsIcon v-if="icon && iconPosition === 'right'" :name="icon" size="sm" class="btn__arrow" />
  </component>
</template>

<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

// One button pair: solid (the main action) and outline (the second action).
// "light" variants sit on a photograph or the chocolate ground.
type Variant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'light'

const props = withDefaults(defineProps<{
  variant?: Variant
  href?: string
  to?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  icon?: string
  iconPosition?: 'left' | 'right'
}>(), {
  variant: 'primary',
  type: 'button',
  disabled: false,
  iconPosition: 'left',
})

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.to ? NuxtLink : props.href ? 'a' : 'button'))

const variantClasses: Record<Variant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-dark',
  secondary: 'bg-accent text-white hover:bg-accent-dark',
  light: 'bg-bone text-ink hover:bg-white',
  outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink/5',
  'outline-light': 'border border-white/50 text-white hover:border-white hover:bg-white/10',
}

const classes = computed(() => ['btn disabled:opacity-50 disabled:pointer-events-none', variantClasses[props.variant]])
</script>
