<template>
  <article class="lift group relative">
    <div class="photo-zoom relative aspect-[4/3] bg-surface">
      <AtomsImage
        :src="image"
        :alt="name"
        :width="800"
        :height="600"
        :rounded="false"
        sizes="xs:100vw sm:50vw lg:420px"
        class="w-full h-full"
        :style="{ viewTransitionName: `destination-image-${slugFromTo}` }"
      />
    </div>

    <div class="pt-5">
      <p class="font-body text-sm text-muted">
        {{ category }} · {{ municipality }}
      </p>
      <h3 class="font-display text-2xl text-ink mt-1.5 leading-snug">
        <!-- Stretched link: the whole card is one target -->
        <NuxtLink :to="to" class="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent">
          {{ name }}
        </NuxtLink>
      </h3>
      <p class="font-body text-muted mt-2 line-clamp-2">
        {{ description }}
      </p>
      <div class="flex items-center mt-4 pt-4 border-t border-line">
        <span class="inline-flex items-center gap-1 font-body text-sm font-medium text-ink" aria-hidden="true">
          Read more
          <AtomsIcon name="heroicons:arrow-right" size="sm" class="transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Category = 'Beaches & Islands' | 'Nature & Adventure' | 'Historical & Cultural' | 'Wellness & Relaxation' | 'Religious Sites'

const props = defineProps<{
  name: string
  municipality: string
  description: string
  image: string
  category: Category
  to: string
}>()

// Slug from the link, so the card photo morphs into the detail page hero
// (shared-element view transition).
const slugFromTo = computed(() => props.to.split('/').pop())
</script>
