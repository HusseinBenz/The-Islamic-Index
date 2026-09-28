<script setup lang="ts">
// The shared Sakina footer, shown on every page (VitePress's own footer is hidden).
import { useData } from 'vitepress'
import { useLayout } from 'vitepress/theme'
const { lang } = useData()
const { hasSidebar } = useLayout()
</script>

<template>
  <footer class="sk-footer ix-footer" :class="{ 'has-sidebar': hasSidebar }">
    <div class="ix-footer__inner">
      <p v-if="lang === 'ar'">
        أُصدر هذا المشروع مجانًا، دون أي ترخيص مرفق. نسأل الله أن يكون فيه نفع لكل قلب — مسلمًا كان أو غير مسلم.
        <span class="ix-footer__small">مبني على <span lang="en">VitePress</span> — والشكر لـ <span lang="en">Evan You</span>.</span>
      </p>
      <p v-else>
        Released freely, with no license attached. May it be of benefit to every heart — Muslim and non-Muslim alike.
        <span class="ix-footer__small">Built on VitePress — thanks to Evan You.</span>
      </p>
      <a class="sk-footer__home" href="https://husseinbenz.github.io/islamic-projects/">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path style="fill: var(--primary)" d="M23 12L19.78 15.22L19.78 19.78L15.22 19.78L12 23L8.78 19.78L4.22 19.78L4.22 15.22L1 12L4.22 8.78L4.22 4.22L8.78 4.22L12 1L15.22 4.22L19.78 4.22L19.78 8.78Z"/><circle cx="12" cy="12" r="4.4" style="fill: var(--bg)"/></svg>
        {{ lang === 'ar' ? 'من المشاريع الإسلامية' : 'Part of Islamic Projects' }}
      </a>
    </div>
  </footer>
</template>
