// https://vitepress.dev/guide/custom-theme
import { h, watch, defineComponent } from 'vue'
import type { Theme } from 'vitepress'
import { useData, inBrowser } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
// Sakīna — the design language shared by all the Islamic Projects (identical file in every project)
import './sakina.css'
import './style.css'
import BooksLibrary from './components/BooksLibrary.vue'
import SakinaProjects from './components/SakinaProjects.vue'
import SakinaFooter from './components/SakinaFooter.vue'
import HeroArt from './components/HeroArt.vue'

const HeroEyebrow = defineComponent(() => {
  const { lang } = useData()
  return () => h('span', { class: 'sk-eyebrow ix-eyebrow' }, lang.value === 'ar' ? 'دليل منتقى' : 'A curated directory')
})

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      'nav-bar-content-after': () => h(SakinaProjects),
      'home-hero-info-before': () => h(HeroEyebrow),
      'home-hero-image': () => h(HeroArt),
      'layout-bottom': () => h(SakinaFooter)
    })
  },
  enhanceApp({ app }) {
    app.component('BooksLibrary', BooksLibrary)
  },
  setup() {
    // Theme and language follow the reader across all the Islamic Projects:
    // VitePress's own switches write the shared sakina-* settings.
    const { isDark, lang } = useData()
    if (!inBrowser) return
    try {
      const shared = localStorage.getItem('sakina-theme')
      if (shared === 'dark' || shared === 'light') isDark.value = shared === 'dark'
    } catch {}
    watch(isDark, (dark) => {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      try { localStorage.setItem('sakina-theme', dark ? 'dark' : 'light') } catch {}
    }, { immediate: true })
    watch(lang, (l) => {
      try { localStorage.setItem('sakina-lang', l === 'ar' ? 'ar' : 'en') } catch {}
    })
  }
} satisfies Theme
