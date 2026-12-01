<template>
  <OrganismsHeaderNavigation :loading="loading" />
  <NuxtPage />
  <OrganismsFooterSection />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

// Only drives the loading bar now — the actual page/element morph is
// handled entirely natively by the View Transitions API (see
// nuxt.config.ts experimental.viewTransition), with zero interference
// from our own animation logic.
const route = useRoute()
const loading = ref(false)

watch(
  () => route.fullPath,
  () => {
    loading.value = true
    setTimeout(() => { loading.value = false }, 500)
  }
)
</script>