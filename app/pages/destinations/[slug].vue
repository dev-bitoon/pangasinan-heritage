<template>
  <main v-if="destination" id="main">
    <!-- Hero: split on the chocolate ground. The name rises line by line on the
         left; the place's photograph settles in its own frame on the right, so a
         small source photo is never blown up to the full screen. -->
    <section class="hero ground-cocoa pt-28 sm:pt-36 pb-16 sm:pb-24" data-enter>
      <div class="wrap grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div class="lg:col-span-5 lg:pt-6">
          <nav class="enter-fade font-body text-cocoa-muted mb-8" style="--d: 0s" aria-label="Breadcrumb">
            <NuxtLink to="/" class="draw-line inline-block py-2 hover:text-cocoa-ink">Home</NuxtLink>
            <span class="mx-2" aria-hidden="true">/</span>
            <NuxtLink to="/destinations" class="draw-line inline-block py-2 hover:text-cocoa-ink">Destinations</NuxtLink>
            <span class="mx-2" aria-hidden="true">/</span>
            <NuxtLink :to="`/destinations?category=${encodeURIComponent(destination.category)}`" class="draw-line inline-block py-2 text-cocoa-ink">{{ destination.category }}</NuxtLink>
          </nav>
          <AtomsSplitText
            :key="destination.slug"
            :lines="nameLines"
            class="font-display text-cocoa-ink text-5xl sm:text-6xl xl:text-7xl leading-[1.02]"
          />
          <p class="enter-fade flex items-center gap-1.5 font-body text-accent-light mt-5" style="--d: 0.3s">
            <AtomsIcon name="heroicons:map-pin" size="sm" />
            <NuxtLink :to="`/destinations?town=${encodeURIComponent(destination.municipality)}`" class="draw-line">{{ destination.municipality }}</NuxtLink>
          </p>
          <p class="enter-fade font-body text-lg text-cocoa-ink/85 mt-6 max-w-md" style="--d: 0.4s">
            {{ destination.description }}
          </p>
          <dl class="enter-fade grid grid-cols-2 gap-6 mt-10 pt-6 border-t border-white/15 font-body" style="--d: 0.5s">
            <div>
              <dt class="text-sm text-cocoa-muted">Best time</dt>
              <dd class="text-cocoa-ink mt-1">{{ destination.bestTimeToVisit }}</dd>
            </div>
            <div>
              <dt class="text-sm text-cocoa-muted">Entrance</dt>
              <dd class="text-cocoa-ink mt-1">{{ destination.entranceFee }}</dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-7">
          <div class="enter-media overflow-hidden aspect-[4/3] lg:aspect-[5/4] bg-cocoa-2">
            <AtomsImage
              :src="destination.image"
              :alt="destination.name"
              :width="1200"
              :height="960"
              :rounded="false"
              sizes="xs:100vw lg:760px"
              loading="eager"
              class="w-full h-full"
              :style="{ viewTransitionName: `destination-image-${destination.slug}` }"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 sm:py-24" aria-labelledby="about-heading">
    <div class="wrap grid grid-cols-1 lg:grid-cols-12 gap-12">
      <!-- Main content -->
      <div class="lg:col-span-7 space-y-14">
        <div>
          <h2 id="about-heading" class="font-display text-4xl text-ink mb-5">About this place</h2>
          <p class="font-body text-lg text-ink/85 leading-relaxed">{{ destination.longDescription }}</p>
        </div>

        <div>
          <h2 class="font-display text-4xl text-ink mb-5">Highlights</h2>
          <ul class="border-t border-line">
            <li v-for="(h, i) in destination.highlights" :key="h" class="flex items-baseline gap-5 py-4 border-b border-line font-body text-lg text-ink">
              <span class="font-display text-accent w-6 shrink-0">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ h }}
            </li>
          </ul>
        </div>

        <div>
          <h2 class="font-display text-4xl text-ink mb-5">Gallery</h2>
          <MoleculesLightboxGallery :images="destination.gallery" :name="destination.name" />
        </div>
      </div>

      <!-- Plan your visit -->
      <aside class="lg:col-span-4 lg:col-start-9">
        <div class="lg:sticky lg:top-28 bg-surface rounded-2xl p-7">
          <h2 class="font-display text-3xl text-ink mb-6">Plan your visit</h2>
          <dl class="font-body">
            <dt class="text-sm text-muted">How to get there</dt>
            <dd class="text-ink mt-1">{{ destination.howToGetThere }}</dd>
          </dl>
          <AtomsButton
            variant="primary"
            class="w-full mt-7"
            icon="heroicons:arrow-up-right"
            icon-position="right"
            :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${destination.name}, ${destination.municipality}, Pangasinan`)}`"
            target="_blank"
            rel="noopener"
          >
            Open in Google Maps
          </AtomsButton>
        </div>
      </aside>
    </div>
    </section>
  </main>

  <main v-else id="main" class="wrap pt-40 pb-24 text-center">
    <h1 class="font-display text-5xl text-ink">Destination not found</h1>
    <AtomsButton to="/destinations" variant="primary" class="mt-8">Back to destinations</AtomsButton>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getDestinationBySlug } from '~/data/destinations'

const route = useRoute()
const destination = computed(() => getDestinationBySlug(route.params.slug as string))
useHead(() => ({ title: destination.value?.name ?? 'Destination not found' }))

// The name split into two lines near its middle, for the line-by-line entrance
const nameLines = computed(() => {
  const words = (destination.value?.name ?? '').split(' ')
  if (words.length < 3) return [words.join(' ')]
  const half = words.join(' ').length / 2
  let n = 0
  let cut = 1
  for (let i = 0; i < words.length - 1; i++) {
    n += words[i].length + 1
    if (n >= half) { cut = i + 1; break }
  }
  return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')]
})
</script>
