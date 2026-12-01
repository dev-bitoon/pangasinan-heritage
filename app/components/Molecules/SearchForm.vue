<template>
  <form
    class="bg-bone border border-line rounded-2xl p-3 sm:p-4 flex flex-col lg:flex-row gap-3 lg:items-center shadow-[0_20px_50px_-30px_rgba(42,29,23,0.45)]"
    role="search"
    @submit.prevent
  >
    <div class="flex-1 flex items-center gap-2 bg-paper border border-line rounded-full px-4 min-h-[48px] focus-within:border-accent">
      <label for="destination-search" class="sr-only">Search destinations</label>
      <AtomsIcon name="heroicons:magnifying-glass" size="sm" color="text-muted" />
      <input
        id="destination-search"
        v-model="query"
        type="search"
        placeholder="Search by place or town"
        class="flex-1 bg-transparent outline-none font-body text-ink placeholder:text-muted"
      >
    </div>

    <label for="filter-category" class="sr-only">Category</label>
    <select id="filter-category" v-model="category" :class="selectClass">
      <option value="">All categories</option>
      <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
    </select>

    <label for="filter-town" class="sr-only">Town</label>
    <select id="filter-town" v-model="town" :class="selectClass">
      <option value="">All towns</option>
      <option v-for="m in towns" :key="m" :value="m">{{ m }}</option>
    </select>

    <label for="filter-sort" class="sr-only">Sort</label>
    <select id="filter-sort" v-model="sort" :class="selectClass">
      <option value="recommended">Sort: recommended</option>
      <option value="name">Sort: name, A to Z</option>
    </select>
  </form>
</template>

<script setup lang="ts">
// A controlled form: the page that holds it owns every value (and keeps them in the URL).
defineProps<{
  categories: readonly string[]
  towns: readonly string[]
}>()

const query = defineModel<string>('query', { default: '' })
const category = defineModel<string>('category', { default: '' })
const town = defineModel<string>('town', { default: '' })
const sort = defineModel<string>('sort', { default: 'recommended' })

const selectClass = 'bg-paper border border-line rounded-full px-4 min-h-[48px] font-body text-ink outline-none focus:border-accent'
</script>
