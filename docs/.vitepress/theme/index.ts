// https://vitepress.dev/guide/custom-theme
import { h, watch, nextTick, provide } from 'vue'
import type { Theme } from 'vitepress'
import { useData, useRoute, inBrowser } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
// Sakīna — the design language shared by all the Islamic Projects (identical file in every project)
import './sakina.css'
import './style.css'
import BooksLibrary from './components/BooksLibrary.vue'
import IxNotFound from './components/IxNotFound.vue'

const motionOK = () => inBrowser && window.matchMedia('(prefers-reduced-motion: no-preference)').matches

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      'not-found': () => h(IxNotFound)
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component('BooksLibrary', BooksLibrary)
  },
  setup() {
    const { isDark } = useData()
    const route = useRoute()

    // Light/dark switches with a circle that grows from the switch (View Transitions; a plain switch elsewhere)
    provide('toggle-appearance', async ({ clientX: x, clientY: y }: MouseEvent) => {
      if (!motionOK() || !('startViewTransition' in document)) { isDark.value = !isDark.value; return }
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      const clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]
      await (document as any).startViewTransition(async () => { isDark.value = !isDark.value; await nextTick() }).ready
      document.documentElement.animate(
        { clipPath: isDark.value ? clipPath.reverse() : clipPath },
        { duration: 420, easing: 'cubic-bezier(.22, .8, .24, 1)', pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)` }
      )
    })

    if (!inBrowser) return
    // Light/dark follows the reader across the Islamic Projects, and the shared colours follow VitePress's switch
    try {
      const shared = localStorage.getItem('sakina-theme')
      if (shared === 'dark' || shared === 'light') isDark.value = shared === 'dark'
    } catch {}
    watch(isDark, (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      try { localStorage.setItem('sakina-theme', dark ? 'dark' : 'light') } catch {}
    }, { immediate: true })

    // A new page fades in softly (CSS only; nothing runs while you read)
    watch(() => route.path, () => nextTick(() => {
      const el = document.querySelector<HTMLElement>('.VPContent')
      if (!el || !motionOK()) return
      el.classList.remove('ix-enter'); void el.offsetWidth; el.classList.add('ix-enter')
    }))
  }
} satisfies Theme
