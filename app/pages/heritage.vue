<template>
  <main id="main">
    <!-- Header: headline enters on load; the festival photograph develops (picture-develops moment) -->
    <section class="hero ground-cocoa pt-32 sm:pt-40 pb-16 sm:pb-24" data-enter>
      <div class="wrap grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div class="lg:col-span-6">
          <p class="enter-fade font-body text-cocoa-muted mb-5" style="--d: 0s">Heritage and culture</p>
          <AtomsSplitText
            :lines="['Festivals, crafts', 'and food of', 'Pangasinan']"
            class="font-display text-cocoa-ink text-5xl sm:text-7xl leading-[1]"
          />
          <p class="enter-fade font-body text-lg text-cocoa-ink/85 mt-7 max-w-md" style="--d: 0.45s">
            Four festivals in calendar order, then the weaving, bamboo work and dishes the province is known for.
          </p>
        </div>
        <figure class="lg:col-span-6 aspect-[4/3]" data-moment="picture-develops" data-moment-opts='{"look": "film"}'>
          <img
            :src="bangus.image"
            alt="Street dancers at the Bangus Festival in Dagupan"
            width="1600"
            height="1200"
          >
        </figure>
      </div>
    </section>

    <!-- Festivals -->
    <section id="festivals" class="py-20 sm:py-28">
      <div class="wrap">
      <h2 class="font-display text-4xl sm:text-6xl text-ink mb-10">Festivals through the year</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-14">
        <article v-for="f in festivals" :id="f.slug" :key="f.slug" class="group scroll-mt-28">
          <div class="photo-zoom relative aspect-[16/10] bg-surface">
            <AtomsImage :src="f.image" :alt="f.name" :width="1000" :height="625" :rounded="false" sizes="xs:100vw sm:50vw lg:640px" class="w-full h-full" />
            <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-bone text-ink text-sm font-body">{{ f.month }}</span>
          </div>
          <p class="font-body text-sm text-muted mt-5">{{ f.municipality }}</p>
          <h3 class="font-display text-3xl text-ink mt-1">{{ f.name }}</h3>
          <p class="font-body text-muted mt-3 max-w-xl">{{ f.description }}</p>
        </article>
      </div>
      </div>
    </section>

    <!-- Crafts & cuisine -->
    <section id="crafts-and-food" class="bg-surface py-20 sm:py-28">
      <div class="wrap">
        <h2 class="font-display text-4xl sm:text-6xl text-ink mb-10">Traditional crafts and cuisine</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          <article v-for="item in craftsAndCuisine" :key="item.name" class="group">
            <div class="photo-zoom aspect-square bg-bone">
              <AtomsImage :src="item.image" :alt="item.name" :width="600" :height="600" :rounded="false" sizes="xs:100vw sm:50vw lg:320px" class="w-full h-full" />
            </div>
            <p class="font-body text-sm text-muted mt-4">{{ item.category }} · {{ item.municipality }}</p>
            <h3 class="font-display text-2xl text-ink mt-1">{{ item.name }}</h3>
            <p class="font-body text-muted mt-2">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { festivals, craftsAndCuisine } from '~/data/destinations'

useHead({ title: 'Heritage and culture' })

// The header photograph: the Bangus Festival in Dagupan
const bangus = festivals.find((f) => f.slug === 'bangus-festival')!
</script>
