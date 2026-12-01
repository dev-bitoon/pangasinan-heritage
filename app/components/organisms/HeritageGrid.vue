<template>
  <section class="relative -mt-16 pb-24">
    <div class="wrap">
      <MoleculesSearchForm
        v-model:query="query"
        v-model:category="category"
        v-model:town="town"
        v-model:sort="sort"
        :categories="destinationCategories"
        :towns="destinationTowns"
      />

      <div class="flex flex-wrap gap-2 mt-8" role="group" aria-label="Filter by category">
        <button
          v-for="cat in ['', ...destinationCategories]"
          :key="cat || 'all'"
          type="button"
          class="btn !min-h-[44px] !px-4 !text-[15px] border"
          :class="category === cat ? 'bg-ink text-bone border-ink' : 'border-ink/20 text-ink hover:border-ink'"
          :aria-pressed="category === cat"
          @click="category = cat"
        >
          {{ cat || 'All' }}
        </button>
      </div>

      <div class="flex items-end justify-between gap-4 mt-14 mb-8">
        <h2 class="font-display text-4xl sm:text-5xl text-ink">{{ heading }}</h2>
        <p class="font-body text-muted shrink-0" role="status">
          {{ filteredDestinations.length }} {{ filteredDestinations.length === 1 ? 'place' : 'places' }}
        </p>
      </div>

      <div v-if="filteredDestinations.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        <MoleculesHeritageCard
          v-for="dest in filteredDestinations"
          :key="dest.to"
          v-bind="dest"
        />
      </div>

      <div v-else class="py-16 text-center">
        <p class="font-body text-muted">No destination matches this search.</p>
        <AtomsButton variant="outline" class="mt-6" @click="clearFilters">Clear the filters</AtomsButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, nextTick } from 'vue'
import { destinationCategories, destinationTowns } from '~/data/destinations'

type Destination = {
  name: string
  municipality: string
  description: string
  image: string
  category: string
  to: string
}

const props = defineProps<{
  destinations: Destination[]
}>()

// Every filter lives in the URL (?q=&category=&town=&sort=), so a town or
// category link from anywhere on the site opens this page already filtered,
// and a filtered view can be shared.
const route = useRoute()
const router = useRouter()
const fromQuery = (key: string) => {
  const v = route.query[key]
  return typeof v === 'string' ? v : ''
}
const setQuery = (key: string, value: string, fallback = '') => {
  const next = { ...route.query }
  if (!value || value === fallback) delete next[key]
  else next[key] = value
  router.replace({ query: next, hash: route.hash })
}

const query = computed({ get: () => fromQuery('q'), set: (v: string) => setQuery('q', v) })
const category = computed({ get: () => fromQuery('category'), set: (v: string) => setQuery('category', v) })
const town = computed({ get: () => fromQuery('town'), set: (v: string) => setQuery('town', v) })
const sort = computed({ get: () => fromQuery('sort') || 'recommended', set: (v: string) => setQuery('sort', v, 'recommended') })

function clearFilters() {
  router.replace({ query: {} })
}

const heading = computed(() => {
  if (category.value && town.value) return `${category.value} in ${town.value}`
  if (category.value) return category.value
  if (town.value) return `Places in ${town.value}`
  return 'Every destination'
})

const filteredDestinations = computed(() => {
  const q = query.value.trim().toLowerCase()
  const list = props.destinations.filter((d) =>
    (!category.value || d.category === category.value)
    && (!town.value || d.municipality === town.value)
    && (!q || d.name.toLowerCase().includes(q) || d.municipality.toLowerCase().includes(q)),
  )
  return sort.value === 'name' ? [...list].sort((a, b) => a.name.localeCompare(b.name)) : list
})

// The header's search icon links here with #destination-search: put the cursor in the box
onMounted(async () => {
  if (route.hash === '#destination-search') {
    await nextTick()
    document.getElementById('destination-search')?.focus()
  }
})
</script>
