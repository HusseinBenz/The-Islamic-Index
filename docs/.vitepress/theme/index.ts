// https://vitepress.dev/guide/custom-theme
import { h, watch } from 'vue'
import type { Theme } from 'vitepress'
import { useData, inBrowser } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
// Sakīna — the design language shared by all the Islamic Projects (identical file in every project)
import './sakina.css'
import './style.css'
import BooksLibrary from './components/BooksLibrary.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component('BooksLibrary', BooksLibrary)
  },
  setup() {
    // Light/dark follows the reader across the Islamic Projects, and the shared colours follow VitePress's switch.
    const { isDark } = useData()
    if (!inBrowser) return
    try {
      const shared = localStorage.getItem('sakina-theme')
      if (shared === 'dark' || shared === 'light') isDark.value = shared === 'dark'
    } catch {}
    watch(isDark, (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      try { localStorage.setItem('sakina-theme', dark ? 'dark' : 'light') } catch {}
    }, { immediate: true })
  }
} satisfies Theme
