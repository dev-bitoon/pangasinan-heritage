<template>
  <div>
    <div class="grid grid-cols-3 gap-3">
      <button
        v-for="(img, i) in images"
        :key="img"
        ref="thumbs"
        type="button"
        class="photo-zoom aspect-square bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        :style="{ visibility: open === i ? 'hidden' : undefined }"
        :aria-label="`Open photo ${i + 1} of ${name}`"
        @click="show(i)"
      >
        <AtomsImage :src="img" :alt="`${name}, photo ${i + 1}`" :width="400" :height="280" :rounded="false" class="w-full h-full" />
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="open !== null"
        class="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-10"
        role="dialog"
        aria-modal="true"
        :aria-label="`${name} photo viewer`"
        @keydown.esc="close"
        @keydown.left="step(-1)"
        @keydown.right="step(1)"
      >
        <div ref="scrim" class="absolute inset-0 bg-cocoa/95" @click="close" />
        <img
          ref="big"
          :src="images[open]"
          :alt="`${name}, photo ${open + 1}`"
          class="relative max-w-full max-h-[82vh] shadow-2xl object-contain"
          @load="onBigLoad"
        >
        <button
          ref="closeBtn"
          type="button"
          class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          aria-label="Close photo viewer"
          @click="close"
        >
          <AtomsIcon name="heroicons:x-mark" size="md" />
        </button>
        <button
          v-if="images.length > 1"
          type="button"
          class="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Previous photo"
          @click="step(-1)"
        >
          <AtomsIcon name="heroicons:chevron-left" size="md" />
        </button>
        <button
          v-if="images.length > 1"
          type="button"
          class="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-ink flex items-center justify-center hover:bg-white transition-colors"
          aria-label="Next photo"
          @click="step(1)"
        >
          <AtomsIcon name="heroicons:chevron-right" size="md" />
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'

// Lightbox grow: the photo grows out of its thumbnail into the centre and
// shrinks back into it on close (a FLIP animation on the big image).
const props = defineProps<{ images: string[], name: string }>()

const open = ref<number | null>(null)
const thumbs = ref<HTMLElement[]>([])
const big = ref<HTMLImageElement | null>(null)
const scrim = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLButtonElement | null>(null)
let growPending = false
let closing = false

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function flipFrom(i: number) {
  const el = big.value
  const thumb = thumbs.value[i]
  if (!el || !thumb) return null
  const a = thumb.getBoundingClientRect()
  const b = el.getBoundingClientRect()
  if (!b.width || !b.height) return null
  const dx = a.left + a.width / 2 - (b.left + b.width / 2)
  const dy = a.top + a.height / 2 - (b.top + b.height / 2)
  const s = Math.max(a.width / b.width, a.height / b.height)
  return `translate(${dx}px, ${dy}px) scale(${s})`
}

async function show(i: number) {
  open.value = i
  growPending = true
  document.documentElement.style.overflow = 'hidden'
  await nextTick()
  closeBtn.value?.focus()
  if (big.value?.complete) onBigLoad()
}

function onBigLoad() {
  if (!growPending || open.value === null) return
  growPending = false
  if (reduced()) return
  const from = flipFrom(open.value)
  if (from) {
    big.value?.animate([{ transform: from, borderRadius: '12px' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(0.34, 1.2, 0.64, 1)' })
  }
  scrim.value?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' })
}

function step(d: number) {
  if (open.value === null) return
  open.value = (open.value + d + props.images.length) % props.images.length
}

async function close() {
  if (open.value === null || closing) return
  const i = open.value
  closing = true
  if (!reduced()) {
    const to = flipFrom(i)
    const anims: Promise<unknown>[] = []
    if (to && big.value) anims.push(big.value.animate([{ transform: 'none' }, { transform: to, borderRadius: '12px' }], { duration: 380, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }).finished)
    if (scrim.value) anims.push(scrim.value.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished)
    await Promise.all(anims).catch(() => {})
  }
  open.value = null
  closing = false
  document.documentElement.style.overflow = ''
  await nextTick()
  thumbs.value[i]?.focus()
}
</script>
