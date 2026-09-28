<script setup lang="ts">
// The shared "All projects" pill: one dot per Islamic Project, linking back to the hub.
import { useData } from 'vitepress'
const { lang } = useData()
</script>

<template>
  <a
    class="sk-projects ix-projects"
    href="https://husseinbenz.github.io/islamic-projects/"
    :aria-label="lang === 'ar' ? 'كل المشاريع الإسلامية' : 'All Islamic projects'"
  >
    <span class="sk-constellation" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    <span class="ix-projects__text">{{ lang === 'ar' ? 'كل المشاريع' : 'All projects' }}</span>
  </a>
</template>
