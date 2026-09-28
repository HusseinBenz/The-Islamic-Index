<script setup lang="ts">
import { inject, ref, watch, computed } from 'vue'

const props = defineProps<{
  href: string
  title: string
  author?: string
  description?: string
}>()

const linkStatuses = inject<{ value: Map<string, string> }>('linkStatuses')
const isCheckingEnabled = inject<{ value: boolean }>('isCheckingEnabled')

const status = computed(() => {
  if (!isCheckingEnabled?.value || !linkStatuses?.value) return null
  return linkStatuses.value.get(props.href) || null
})
</script>

<template>
  <div class="book-item">
    <span class="status-indicator" v-if="isCheckingEnabled">
      <span v-if="status === 'checking'" class="dot checking" title="Checking..."></span>
      <span v-else-if="status === 'alive'" class="dot alive" title="Link appears to be working"></span>
      <span v-else-if="status === 'dead'" class="dot dead" title="Link may be dead"></span>
      <span v-else class="dot neutral"></span>
    </span>
    <a :href="href" target="_blank" rel="noopener noreferrer" class="book-link">
      <strong>{{ title }}</strong>
    </a>
    <span v-if="author" class="book-author"> — {{ author }}</span>
    <span v-if="status === 'dead'" class="dead-notice">[link may be dead]</span>
    <p v-if="description" class="book-description">{{ description }}</p>
  </div>
</template>

<style scoped>
.book-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem;
  margin: 0.5rem 0;
  line-height: 1.6;
}

.status-indicator {
  display: inline-flex;
  align-items: center;
  margin-right: 0.25rem;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.dot.neutral {
  background: var(--vp-c-border);
}

.dot.checking {
  background: var(--vp-c-warning-1);
  animation: pulse 1s infinite;
}

.dot.alive {
  background: var(--primary);
}

.dot.dead {
  background: var(--rose);
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.book-link {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.book-link:hover {
  text-decoration: underline;
}

.book-author {
  color: var(--vp-c-text-2);
}

.dead-notice {
  color: var(--rose);
  font-size: 0.85em;
  font-style: italic;
  margin-left: 0.5rem;
}

.book-description {
  width: 100%;
  margin: 0.25rem 0 0 0;
  padding-left: 1rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}
</style>
