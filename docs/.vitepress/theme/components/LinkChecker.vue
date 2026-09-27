<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const isCheckingEnabled = ref(false)
const linkStatuses = ref<Map<string, 'checking' | 'alive' | 'dead'>>(new Map())
const isChecking = ref(false)

const toggleChecking = () => {
  isCheckingEnabled.value = !isCheckingEnabled.value
  if (isCheckingEnabled.value) {
    checkAllLinks()
  } else {
    linkStatuses.value.clear()
  }
}

const checkLink = async (url: string): Promise<boolean> => {
  try {
    // Use a CORS proxy or HEAD request approach
    // Since we can't directly check due to CORS, we'll use an image/fetch approach
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)
    
    const response = await fetch(url, {
      method: 'HEAD',
      mode: 'no-cors',
      signal: controller.signal
    })
    
    clearTimeout(timeoutId)
    // In no-cors mode, we can't read the response, but if it doesn't throw, assume alive
    return true
  } catch (error) {
    // If fetch fails completely, the link might be dead
    return false
  }
}

const checkAllLinks = async () => {
  if (isChecking.value) return
  isChecking.value = true
  
  const bookLinks = document.querySelectorAll('.book-link')
  const urls: string[] = []
  
  bookLinks.forEach((link) => {
    const href = link.getAttribute('href')
    if (href) {
      urls.push(href)
      linkStatuses.value.set(href, 'checking')
    }
  })
  
  // Check links in batches to avoid overwhelming
  for (const url of urls) {
    if (!isCheckingEnabled.value) break
    
    try {
      const isAlive = await checkLink(url)
      linkStatuses.value.set(url, isAlive ? 'alive' : 'dead')
    } catch {
      linkStatuses.value.set(url, 'dead')
    }
    
    // Small delay between checks
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  
  isChecking.value = false
}

const getStatus = (url: string) => {
  return linkStatuses.value.get(url) || null
}

// Expose to template
defineExpose({ isCheckingEnabled, linkStatuses, getStatus })
</script>

<template>
  <div class="link-checker-container">
    <div class="link-checker-toggle">
      <label class="toggle-label">
        <input 
          type="checkbox" 
          :checked="isCheckingEnabled" 
          @change="toggleChecking"
          class="toggle-input"
        />
        <span class="toggle-slider"></span>
        <span class="toggle-text">
          Check Links Liveness
          <span v-if="isChecking" class="checking-indicator">(checking...)</span>
        </span>
      </label>
      <p class="toggle-description">
        Enable to check if download links are accessible. A green dot means the link is likely working, red means it may be dead.
      </p>
    </div>
  </div>
</template>

<style scoped>
.link-checker-container {
  margin: 1.5rem 0;
  padding: 1rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
}

.link-checker-toggle {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
}

.toggle-input {
  display: none;
}

.toggle-slider {
  width: 44px;
  height: 24px;
  background: var(--vp-c-border);
  border-radius: 12px;
  position: relative;
  transition: background 0.3s ease;
  flex-shrink: 0;
}

.toggle-slider::after {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  background: white;
  border-radius: 50%;
  top: 3px;
  left: 3px;
  transition: transform 0.3s ease;
}

.toggle-input:checked + .toggle-slider {
  background: var(--vp-c-brand-1);
}

.toggle-input:checked + .toggle-slider::after {
  transform: translateX(20px);
}

.toggle-text {
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.checking-indicator {
  color: var(--vp-c-text-2);
  font-weight: 400;
  font-size: 0.9em;
}

.toggle-description {
  margin: 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  padding-left: 56px;
}
</style>
