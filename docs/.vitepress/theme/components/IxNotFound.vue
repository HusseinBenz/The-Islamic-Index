<script setup lang="ts">
// The 404 page: VitePress's own texts (and the Arabic ones from the config), with a compass
// star that swings as if searching, a way back, and a few places to start.
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { theme, lang } = useData()
const ar = computed(() => lang.value === 'ar')
const nf = computed(() => theme.value.notFound ?? {})
const home = computed(() => withBase(nf.value.link ?? (ar.value ? '/ar/' : '/')))
const topics = computed(() =>
  ar.value
    ? [{ text: 'القرآن الكريم', link: '/ar/topics/quran/' }]
    : [
        { text: 'Quran', link: '/topics/quran/' },
        { text: 'Hadith', link: '/topics/hadith/' },
        { text: 'Books Library', link: '/topics/books-library/' },
        { text: 'Prayer & Daily Tools', link: '/topics/prayer-tools/' }
      ]
)
const canGoBack = ref(false)
onMounted(() => { canGoBack.value = window.history.length > 1 })
function goBack() { window.history.back() }
</script>

<template>
  <div class="NotFound ix-404">
    <div class="ix-404__sky" aria-hidden="true"><i v-for="n in 9" :key="n" /></div>
    <p class="code" :aria-label="nf.code ?? '404'">
      <span aria-hidden="true">4</span>
      <svg class="ix-404__star" viewBox="-12 -12 24 24" aria-hidden="true">
        <path d="M11 0L7.78 3.22L7.78 7.78L3.22 7.78L0 11L-3.22 7.78L-7.78 7.78L-7.78 3.22L-11 0L-7.78 -3.22L-7.78 -7.78L-3.22 -7.78L0 -11L3.22 -7.78L7.78 -7.78L7.78 -3.22Z" />
        <path class="ix-404__needle" d="M0 -6.2L1.3 0L0 6.2L-1.3 0Z" />
        <circle r="1.1" />
      </svg>
      <span aria-hidden="true">4</span>
    </p>
    <h1 class="title">{{ nf.title ?? 'PAGE NOT FOUND' }}</h1>
    <div class="divider" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M11 0L7.78 3.22L7.78 7.78L3.22 7.78L0 11L-3.22 7.78L-7.78 7.78L-7.78 3.22L-11 0L-7.78 -3.22L-7.78 -7.78L-3.22 -7.78L0 -11L3.22 -7.78L7.78 -7.78L7.78 -3.22Z" /></svg></div>
    <blockquote class="quote">
      {{ nf.quote ?? "But if you don't change your direction, and if you keep looking, you may end up where you are heading." }}
    </blockquote>
    <div class="action">
      <a class="link" :href="home" :aria-label="nf.linkLabel ?? 'go to home'">{{ nf.linkText ?? 'Take me home' }}</a>
      <button v-if="canGoBack" class="link link--ghost" type="button" @click="goBack">{{ ar ? 'رجوع' : 'Go back' }}</button>
    </div>
    <nav class="ix-404__topics" :aria-label="ar ? 'مواضيع' : 'Topics'">
      <span>{{ ar ? 'أو ابدأ من هنا' : 'Or start here' }}</span>
      <a v-for="t in topics" :key="t.link" :href="withBase(t.link)">{{ t.text }}</a>
    </nav>
  </div>
</template>
