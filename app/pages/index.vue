<template>
  <main id="main">
    <!-- Hero: one photograph settling while the headline rises line by line -->
    <section class="hero relative h-[100svh] min-h-[600px] flex items-end overflow-hidden bg-cocoa" data-enter>
      <div class="hero__bg absolute inset-0 enter-media">
        <AtomsImage
          src="/images/hundred_island1.jpg"
          alt="Hundred Islands off Alaminos"
          :width="1920"
          :height="1080"
          :rounded="false"
          sizes="xs:1000px sm:1280px md:1600px lg:1920px xl:1920px xxl:1920px"
          loading="eager"
          fetchpriority="high"
          class="w-full h-full"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-cocoa/90 via-cocoa/60 to-cocoa/50 sm:to-cocoa/25" />
      </div>

      <div class="wrap relative pb-16 sm:pb-20">
        <div class="max-w-4xl">
          <p class="enter-fade font-body text-white mb-5" style="--d: 0s">Philippines, Ilocos Region</p>
          <AtomsSplitText
            :lines="['Islands, shrines', 'and festivals of', 'Pangasinan']"
            class="font-display text-white text-[3.2rem] sm:text-7xl lg:text-[6.5rem] leading-[0.98]"
          />
          <div>
            <p class="enter-fade font-body text-lg text-white mt-7 max-w-xl" style="--d: 0.5s">
              A guide to the province's 48 towns and cities, from the Hundred Islands off Alaminos to the basilica in Manaoag.
            </p>
            <div class="enter-fade flex flex-wrap gap-3 mt-7" style="--d: 0.62s">
              <AtomsButton to="/destinations" variant="light" icon="heroicons:arrow-right" icon-position="right">
                Explore destinations
              </AtomsButton>
              <AtomsButton to="/#festivals" variant="outline-light">
                See the festivals
              </AtomsButton>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. Where the name comes from: word-highlight moment (taste skill) -->
    <section class="ground-cocoa min-h-screen flex items-center py-24" data-moment="word-highlight" aria-labelledby="ink-heading">
      <div class="wrap">
        <h2 id="ink-heading" class="font-body text-cocoa-muted mb-8">Where the name comes from</h2>
        <p class="mo-wh__text">
          Pangasinan means <strong>land of salt.</strong> For centuries its coast made salt, its rivers fed the bangus ponds of Dagupan, and its towns built churches and fiestas around both.
        </p>
      </div>
    </section>

    <!-- 2. Places to visit -->
    <section id="destinations" class="py-20 sm:py-28">
      <div class="wrap">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 class="font-display text-4xl sm:text-6xl text-ink">{{ activeCategory ?? 'Places to visit first' }}</h2>
          <NuxtLink :to="allLink" class="draw-line self-start sm:self-auto inline-flex items-center gap-1.5 font-body font-medium text-ink py-3">
            {{ activeCategory ? 'Open in destinations' : 'All destinations' }}
            <AtomsIcon name="heroicons:arrow-right" size="sm" />
          </NuxtLink>
        </div>

        <div class="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter destinations by category">
          <button
            v-for="cat in [null, ...destinationCategories]"
            :key="cat ?? 'all'"
            type="button"
            class="btn !min-h-[44px] !px-4 !text-[15px] border"
            :class="activeCategory === cat ? 'bg-ink text-bone border-ink' : 'border-ink/20 text-ink hover:border-ink'"
            :aria-pressed="activeCategory === cat"
            @click="activeCategory = cat"
          >
            {{ cat ?? 'Top picks' }}
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          <MoleculesHeritageCard v-for="dest in shownDestinations" :key="dest.to" v-bind="dest" />
        </div>
      </div>
    </section>

    <!-- 3. Festivals, in calendar order -->
    <section id="festivals" class="py-20 sm:py-28 border-t border-line">
      <div class="wrap">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 class="font-display text-4xl sm:text-6xl text-ink">Festivals through the year</h2>
          <NuxtLink to="/heritage" class="draw-line self-start sm:self-auto inline-flex items-center gap-1.5 font-body font-medium text-ink py-3">
            Festivals, crafts and food
            <AtomsIcon name="heroicons:arrow-right" size="sm" />
          </NuxtLink>
        </div>
        <OrganismsFestivalPanels :festivals="festivals" />
      </div>
    </section>

    <!-- 4. Towns in this guide: each name leads to what the town is known for here -->
    <section class="bg-surface py-16 sm:py-24" aria-labelledby="towns-heading">
      <div class="wrap">
        <h2 id="towns-heading" class="font-body text-muted mb-6">Towns in this guide</h2>
        <ul class="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-display text-ink text-4xl sm:text-6xl lg:text-7xl leading-[1.12]">
          <li v-for="(town, i) in guideTowns" :key="town.name" class="flex items-baseline gap-x-4">
            <NuxtLink :to="town.to" class="draw-line hover:text-accent transition-colors duration-150">{{ town.name }}</NuxtLink>
            <span v-if="i < guideTowns.length - 1" class="text-accent" aria-hidden="true">/</span>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { destinations, festivals, guideTowns, destinationCategories } from '~/data/destinations'

const activeCategory = ref<string | null>(null)
const allLink = computed(() => activeCategory.value ? `/destinations?category=${encodeURIComponent(activeCategory.value)}` : '/destinations')

const topPicks = ['hundred-islands', 'cape-bolinao', 'balungao-hotspring']
const shownDestinations = computed(() => {
  const list = activeCategory.value
    ? destinations.filter((d) => d.category === activeCategory.value)
    : destinations.filter((d) => topPicks.includes(d.slug))
  return list.map((d) => ({ ...d, to: `/destinations/${d.slug}` }))
})
</script>
