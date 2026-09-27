<script setup lang="ts">
import { ref, provide, onMounted } from 'vue'

const isCheckingEnabled = ref(false)
const linkStatuses = ref<Map<string, 'checking' | 'alive' | 'dead'>>(new Map())
const isChecking = ref(false)

// Provide to child components
provide('isCheckingEnabled', isCheckingEnabled)
provide('linkStatuses', linkStatuses)

const toggleChecking = async () => {
  isCheckingEnabled.value = !isCheckingEnabled.value
  
  if (isCheckingEnabled.value) {
    await checkAllLinks()
  } else {
    linkStatuses.value = new Map()
  }
}

const checkLink = async (url: string): Promise<boolean> => {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    
    // Try fetching with no-cors mode
    await fetch(url, {
      method: 'HEAD',
      mode: 'no-cors',
      signal: controller.signal
    })
    
    clearTimeout(timeoutId)
    return true
  } catch (error) {
    return false
  }
}

const checkAllLinks = async () => {
  if (isChecking.value) return
  isChecking.value = true
  
  // Wait a moment for DOM to be ready
  await new Promise(resolve => setTimeout(resolve, 100))
  
  const bookLinks = document.querySelectorAll('.book-link')
  const urls: string[] = []
  
  bookLinks.forEach((link) => {
    const href = link.getAttribute('href')
    if (href && href.startsWith('http')) {
      urls.push(href)
      linkStatuses.value.set(href, 'checking')
    }
  })
  
  // Force reactivity update
  linkStatuses.value = new Map(linkStatuses.value)
  
  // Check links with small delays
  for (const url of urls) {
    if (!isCheckingEnabled.value) break
    
    try {
      const isAlive = await checkLink(url)
      linkStatuses.value.set(url, isAlive ? 'alive' : 'dead')
      // Force reactivity
      linkStatuses.value = new Map(linkStatuses.value)
    } catch {
      linkStatuses.value.set(url, 'dead')
      linkStatuses.value = new Map(linkStatuses.value)
    }
    
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  
  isChecking.value = false
}
</script>

<template>
  <div class="books-library">
    <!-- Toggle Section -->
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
          Enable to check if download links are accessible. 
          <span class="dot-legend"><span class="dot alive"></span> likely working</span>
          <span class="dot-legend"><span class="dot dead"></span> may be dead</span>
        </p>
      </div>
    </div>

    <!-- Disclaimer -->
    <div class="disclaimer">
      <p>
        <strong>⚠️ Disclaimer:</strong> This website does not host any files. 
        All links point to external sources. If you find a dead link, please 
        <a href="/The-Islamic-Index/contact-us/">contact us</a> so we can update it.
      </p>
    </div>

    <!-- Book Categories -->
    <slot></slot>
  </div>
</template>

<style scoped>
.books-library {
  max-width: 100%;
}

.link-checker-container {
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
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
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.dot-legend {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.dot.alive {
  background: #22c55e;
}

.dot.dead {
  background: #ef4444;
}

.disclaimer {
  margin: 1rem 0 2rem;
  padding: 1rem 1.25rem;
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.1), rgba(234, 179, 8, 0.05));
  border-left: 4px solid #eab308;
  border-radius: 0 8px 8px 0;
}

.disclaimer p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}

.disclaimer a {
  color: var(--vp-c-brand-1);
}
</style>
