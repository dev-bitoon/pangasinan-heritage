// Mounts the taste-skill "moments" (public/assets/moments) on every page.
// The kit is plain ES modules served from public/, so it is loaded at runtime
// and re-mounted after each client-side navigation.
type MomentsApi = {
  mountAll: (root?: ParentNode) => Promise<unknown>
  unmountAll: (root?: ParentNode) => void
}

export default defineNuxtPlugin((nuxtApp) => {
  const w = window as unknown as { __momentsManual?: boolean }
  w.__momentsManual = true
  document.documentElement.classList.add('mo-js')
  setTimeout(() => document.documentElement.classList.add('mo-safe'), 2500)

  const base = useRuntimeConfig().app.baseURL
  let api: Promise<MomentsApi> | null = null
  const load = () => (api ??= import(/* @vite-ignore */ `${base}assets/moments/moments.js`) as Promise<MomentsApi>)

  const remount = async () => {
    try {
      const m = await load()
      m.unmountAll(document)
      await m.mountAll(document)
    }
    catch (e) {
      // A failed module leaves every moment in its finished, readable state
      document.documentElement.classList.add('mo-safe')
      console.warn('moments: could not load', e)
    }
  }

  nuxtApp.hook('app:mounted', () => { remount() })
  nuxtApp.hook('page:finish', () => { requestAnimationFrame(() => remount()) })
})
