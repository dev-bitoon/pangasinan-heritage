<template>
  <footer class="closing ground-cocoa pt-20 pb-10">
    <div class="wrap">
      <div class="grid gap-12 md:grid-cols-12">
        <div class="md:col-span-6">
          <p class="font-display text-5xl sm:text-6xl leading-none">Pangasinan</p>
          <p class="font-body text-cocoa-muted mt-4 max-w-sm">
            A guide to the province's islands, shrines, festivals, crafts and food.
          </p>
        </div>
        <nav class="md:col-span-3" aria-label="Footer">
          <p class="font-body text-sm text-cocoa-muted mb-3">Explore</p>
          <ul class="font-body">
            <li v-for="l in links" :key="l.to">
              <NuxtLink :to="l.to" class="draw-line inline-block py-2.5 text-cocoa-ink">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
        <div class="md:col-span-3">
          <p class="font-body text-sm text-cocoa-muted mb-3">Province</p>
          <p class="font-body text-cocoa-ink py-2.5">Ilocos Region, Philippines</p>
          <p class="font-body text-cocoa-ink">Capital: Lingayen</p>
        </div>
      </div>
      <div class="border-t border-white/10 mt-16 pt-6 flex flex-col sm:flex-row justify-between gap-2 font-body text-sm text-cocoa-muted">
        <p>© {{ year }} Pangasinan Heritage</p>
        <p>Photographs: their owners, including Wikimedia Commons contributors.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const links = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Heritage and culture', to: '/heritage' },
]
</script>
