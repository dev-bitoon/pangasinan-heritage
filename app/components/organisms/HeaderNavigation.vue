<template>
  <header class="nav fixed top-0 inset-x-0 z-50">
    <div
      class="absolute top-0 left-0 h-[3px] bg-accent"
      :style="{ width: loading ? '100%' : '0%', opacity: loading ? 1 : 0, transition: 'width 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease-out' }"
      aria-hidden="true"
    />
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-full focus:bg-bone focus:text-ink">Skip to content</a>
    <!-- Ground: clear over the home hero until the page scrolls, then bone -->
    <div
      class="absolute inset-0 -z-10 border-b transition-colors duration-300"
      :class="solid ? 'bg-bone/95 backdrop-blur-md border-line' : 'bg-transparent border-transparent'"
      aria-hidden="true"
    />

    <div class="wrap">
      <div class="flex items-center justify-between h-16 sm:h-20">
        <NuxtLink to="/" class="flex items-baseline gap-2" :class="solid ? 'text-ink' : 'text-white'">
          <span class="font-display text-2xl">Pangasinan</span>
          <span class="hidden sm:inline font-body text-xs" :class="solid ? 'text-muted' : 'text-white/75'">Heritage guide</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <MoleculesNavigationItem
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :active="isActive(item.to)"
            :light="!solid"
          >
            {{ item.label }}
          </MoleculesNavigationItem>
        </nav>

        <div class="flex items-center gap-2">
          <NuxtLink
            to="/destinations#destination-search"
            aria-label="Search destinations"
            class="hidden sm:flex w-11 h-11 items-center justify-center rounded-full transition-colors duration-150"
            :class="solid ? 'text-ink hover:bg-ink/5' : 'text-white hover:bg-white/10'"
          >
            <AtomsIcon name="heroicons:magnifying-glass" size="md" />
          </NuxtLink>
          <button
            type="button"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-nav"
            class="md:hidden w-11 h-11 flex items-center justify-center rounded-full transition-colors duration-150"
            :class="solid ? 'text-ink hover:bg-ink/5' : 'text-white hover:bg-white/10'"
            @click="mobileOpen = !mobileOpen"
          >
            <AtomsIcon :name="mobileOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'" size="md" />
          </button>
        </div>
      </div>
    </div>

    <nav
      v-if="mobileOpen"
      id="mobile-nav"
      class="md:hidden h-[calc(100svh-4rem)] px-[clamp(20px,5.6vw,80px)] pt-8 flex flex-col gap-2 bg-bone"
      aria-label="Mobile navigation"
    >
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="font-display text-4xl py-3 border-b border-line"
        :class="isActive(item.to) ? 'text-accent' : 'text-ink'"
        :aria-current="isActive(item.to) ? 'page' : undefined"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

defineProps<{ loading?: boolean }>()

const mobileOpen = ref(false)
const isScrolled = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 40
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const route = useRoute()
watch(() => route.fullPath, () => { mobileOpen.value = false })

// Pages whose first screen is a dark photograph or chocolate ground start clear
const overDark = computed(() => route.path === '/' || route.path === '/heritage' || route.path === '/destinations' || route.path.startsWith('/destinations/'))
const solid = computed(() => !overDark.value || isScrolled.value || mobileOpen.value)

const isActive = (to: string) => to === '/' ? route.path === '/' : route.path.startsWith(to)

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Heritage and culture', to: '/heritage' },
]
</script>
