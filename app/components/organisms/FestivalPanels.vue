<template>
  <div class="flex flex-col lg:flex-row gap-3 lg:h-[34rem]">
    <NuxtLink
      v-for="(f, i) in festivals"
      :key="f.name"
      :to="`/heritage#${f.slug}`"
      class="group relative shrink-0 lg:shrink lg:basis-0 min-w-0 min-h-0 overflow-hidden bg-cocoa focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      :class="i === active ? 'lg:grow-[5] h-80 lg:h-auto' : 'lg:grow h-80 lg:h-auto'"
      style="transition: flex-grow 0.8s var(--ease-enter), height 0.6s var(--ease-enter);"
      @pointerenter="active = i"
      @focus="active = i"
    >
      <div class="photo-zoom absolute inset-0">
        <AtomsImage :src="f.image" :alt="f.name" :width="1000" :height="700" :rounded="false" sizes="xs:100vw lg:1000px" class="w-full h-full" />
      </div>
      <div
        class="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/70 to-cocoa/10 transition-opacity duration-500"
        :class="i === active ? 'opacity-100' : 'opacity-80'"
      />
      <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-bone text-ink text-sm font-body">{{ f.month }}</span>
      <div
        class="absolute left-5 right-5 bottom-5 text-white transition-all duration-500 ease-enter"
        :class="i === active ? 'opacity-100 translate-y-0 delay-150' : 'opacity-100 lg:opacity-0 lg:translate-y-2'"
      >
        <p class="font-body text-sm text-white mb-1">{{ f.municipality }}</p>
        <h3 class="font-display text-2xl sm:text-4xl leading-tight">{{ f.name }}</h3>
        <p class="font-body text-white mt-3 max-w-lg" :class="i === active ? '' : 'lg:hidden'">{{ f.description }}</p>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Festival } from '~/data/destinations'

// Expanding panels (BrewedOps "Expanding panels"): the hovered or focused festival widens.
defineProps<{ festivals: Festival[] }>()
const active = ref(0)
</script>
