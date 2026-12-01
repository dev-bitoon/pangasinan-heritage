<template>
  <main id="main">
    <section class="hero ground-cocoa pt-32 sm:pt-40 pb-32 sm:pb-36" data-enter>
      <div class="wrap grid lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-8">
          <p class="enter-fade font-body text-cocoa-muted mb-5" style="--d: 0s">Destinations</p>
          <AtomsSplitText
            :lines="['Beaches, falls and', 'shrines to visit']"
            class="font-display text-cocoa-ink text-5xl sm:text-7xl leading-[1]"
          />
        </div>
        <p class="lg:col-span-4 enter-fade font-body text-lg text-cocoa-ink/85" style="--d: 0.4s">
          Search by name or town, or filter by category, to plan a trip across Pangasinan.
        </p>
      </div>
    </section>

    <!-- Search + grid, pulled up over the header -->
    <OrganismsHeritageGrid :destinations="destinations" />
  </main>
</template>

<script setup lang="ts">
import { destinations as allDestinations } from '~/data/destinations'

useHead({ title: 'Destinations' })
const destinations = allDestinations.map((d) => ({ ...d, to: `/destinations/${d.slug}` }))
</script>
