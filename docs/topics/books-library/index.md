---
title: Islamic Books Library
---

<script setup>
import { ref, provide, onMounted } from 'vue'

const isCheckingEnabled = ref(false)
const linkStatuses = ref(new Map())
const isChecking = ref(false)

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

const checkLink = async (url) => {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    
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
  
  await new Promise(resolve => setTimeout(resolve, 200))
  
  const bookLinks = document.querySelectorAll('.book-link')
  const urls = []
  
  bookLinks.forEach((link) => {
    const href = link.getAttribute('href')
    if (href && href.startsWith('http')) {
      urls.push(href)
      linkStatuses.value.set(href, 'checking')
    }
  })
  
  linkStatuses.value = new Map(linkStatuses.value)
  
  for (const url of urls) {
    if (!isCheckingEnabled.value) break
    
    try {
      const isAlive = await checkLink(url)
      linkStatuses.value.set(url, isAlive ? 'alive' : 'dead')
      linkStatuses.value = new Map(linkStatuses.value)
    } catch {
      linkStatuses.value.set(url, 'dead')
      linkStatuses.value = new Map(linkStatuses.value)
    }
    
    await new Promise(resolve => setTimeout(resolve, 150))
  }
  
  isChecking.value = false
}

const getStatus = (url) => {
  if (!isCheckingEnabled.value) return null
  return linkStatuses.value.get(url) || null
}
</script>

<style>
.link-checker-box {
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
}

.toggle-wrapper {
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

.checking-text {
  color: var(--vp-c-text-2);
  font-weight: 400;
  font-size: 0.9em;
}

.toggle-desc {
  margin: 0;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  padding-left: 56px;
}

.legend-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 4px;
  vertical-align: middle;
}

.legend-dot.green { background: #22c55e; }
.legend-dot.red { background: #ef4444; }

.disclaimer-box {
  margin: 1rem 0 2rem;
  padding: 1rem 1.25rem;
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.1), rgba(234, 179, 8, 0.05));
  border-left: 4px solid #eab308;
  border-radius: 0 8px 8px 0;
}

.disclaimer-box p {
  margin: 0;
  font-size: 0.9rem;
}

.book-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem;
  margin: 0.4rem 0;
  line-height: 1.6;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 6px;
  flex-shrink: 0;
}

.status-dot.checking {
  background: #eab308;
  animation: pulse 1s infinite;
}

.status-dot.alive {
  background: #22c55e;
}

.status-dot.dead {
  background: #ef4444;
}

.status-dot.neutral {
  background: var(--vp-c-border);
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
  color: #ef4444;
  font-size: 0.85em;
  font-style: italic;
  margin-left: 0.5rem;
}
</style>

# Islamic Books Library 📚

Assalamu alaikum, and welcome to our Islamic Books Library. Here you will find direct links to download authentic Islamic books in PDF format, organized by subject.

<div class="link-checker-box">
  <div class="toggle-wrapper">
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
        <span v-if="isChecking" class="checking-text">(checking...)</span>
      </span>
    </label>
    <p class="toggle-desc">
      Enable to verify download links. 
      <span><span class="legend-dot green"></span>likely working</span> · 
      <span><span class="legend-dot red"></span>may be dead</span>
    </p>
  </div>
</div>

<div class="disclaimer-box">
  <p>
    <strong>⚠️ Disclaimer:</strong> This website does not host any files. All links point to external sources where books are made available by their respective publishers or rights holders. If you find a dead link, please <a href="/The-Islamic-Index/contact-us/">contact us</a> so we can update it.
  </p>
</div>

---

## Quran & Tafsir

### Quran Translations

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://ia801301.us.archive.org/5/items/TheNobleQuran_201311/The-Noble-Quran.pdf') || 'neutral'"></span>
  <a href="https://ia801301.us.archive.org/5/items/TheNobleQuran_201311/The-Noble-Quran.pdf" target="_blank" class="book-link"><strong>The Noble Quran (Hilali-Khan Translation)</strong></a>
  <span class="book-author">— Muhsin Khan & Taqi-ud-Din Hilali</span>
  <span v-if="getStatus('https://ia801301.us.archive.org/5/items/TheNobleQuran_201311/The-Noble-Quran.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/QuranSaheehInternational/Quran-Saheeh-International.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/QuranSaheehInternational/Quran-Saheeh-International.pdf" target="_blank" class="book-link"><strong>The Quran (Saheeh International)</strong></a>
  <span class="book-author">— Saheeh International</span>
  <span v-if="getStatus('https://archive.org/download/QuranSaheehInternational/Quran-Saheeh-International.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/QuranYusufAli/Quran-Yusuf-Ali.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/QuranYusufAli/Quran-Yusuf-Ali.pdf" target="_blank" class="book-link"><strong>The Holy Quran (Yusuf Ali Translation)</strong></a>
  <span class="book-author">— Abdullah Yusuf Ali</span>
  <span v-if="getStatus('https://archive.org/download/QuranYusufAli/Quran-Yusuf-Ali.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

### Tafsir (Quran Commentary)

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/TafsirIbnKathirAllVolumes/Tafsir-Ibn-Kathir-All-Volumes.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/TafsirIbnKathirAllVolumes/Tafsir-Ibn-Kathir-All-Volumes.pdf" target="_blank" class="book-link"><strong>Tafsir Ibn Kathir (Complete)</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://archive.org/download/TafsirIbnKathirAllVolumes/Tafsir-Ibn-Kathir-All-Volumes.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/quran/maarif/maarif.php') || 'neutral'"></span>
  <a href="https://islamicstudies.info/quran/maarif/maarif.php" target="_blank" class="book-link"><strong>Ma'ariful Quran (Online Reader)</strong></a>
  <span class="book-author">— Mufti Muhammad Shafi</span>
  <span v-if="getStatus('https://islamicstudies.info/quran/maarif/maarif.php') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/tafheem.php') || 'neutral'"></span>
  <a href="https://islamicstudies.info/tafheem.php" target="_blank" class="book-link"><strong>Tafheem ul-Quran (Online Reader)</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/tafheem.php') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/FiZilalAlQuranInTheShadesOfTheQuran/Fi-Zilal-al-Quran.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/FiZilalAlQuranInTheShadesOfTheQuran/Fi-Zilal-al-Quran.pdf" target="_blank" class="book-link"><strong>Fi Zilal al-Quran (In the Shade of the Quran)</strong></a>
  <span class="book-author">— Sayyid Qutb</span>
  <span v-if="getStatus('https://archive.org/download/FiZilalAlQuranInTheShadesOfTheQuran/Fi-Zilal-al-Quran.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Hadith Collections

### The Six Major Collections (Kutub al-Sittah)

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SahihAlBukhariVol.317732737702702/Sahih-al-Bukhari-Vol.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SahihAlBukhariVol.317732737702702/Sahih-al-Bukhari-Vol.pdf" target="_blank" class="book-link"><strong>Sahih al-Bukhari (Complete)</strong></a>
  <span class="book-author">— Imam al-Bukhari</span>
  <span v-if="getStatus('https://archive.org/download/SahihAlBukhariVol.317732737702702/Sahih-al-Bukhari-Vol.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SahihMuslim-Arabic-english7Volumes/Sahih-Muslim-Arabic-English.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SahihMuslim-Arabic-english7Volumes/Sahih-Muslim-Arabic-English.pdf" target="_blank" class="book-link"><strong>Sahih Muslim (Complete)</strong></a>
  <span class="book-author">— Imam Muslim</span>
  <span v-if="getStatus('https://archive.org/download/SahihMuslim-Arabic-english7Volumes/Sahih-Muslim-Arabic-English.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SunanAbuDawud/Sunan-Abu-Dawud.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SunanAbuDawud/Sunan-Abu-Dawud.pdf" target="_blank" class="book-link"><strong>Sunan Abu Dawud</strong></a>
  <span class="book-author">— Imam Abu Dawud</span>
  <span v-if="getStatus('https://archive.org/download/SunanAbuDawud/Sunan-Abu-Dawud.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/JamiAtTirmidhi/Jami-at-Tirmidhi.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/JamiAtTirmidhi/Jami-at-Tirmidhi.pdf" target="_blank" class="book-link"><strong>Jami` at-Tirmidhi</strong></a>
  <span class="book-author">— Imam at-Tirmidhi</span>
  <span v-if="getStatus('https://archive.org/download/JamiAtTirmidhi/Jami-at-Tirmidhi.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SunanAnNasai/Sunan-an-Nasai.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SunanAnNasai/Sunan-an-Nasai.pdf" target="_blank" class="book-link"><strong>Sunan an-Nasa'i</strong></a>
  <span class="book-author">— Imam an-Nasa'i</span>
  <span v-if="getStatus('https://archive.org/download/SunanAnNasai/Sunan-an-Nasai.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SunanIbnMajah/Sunan-Ibn-Majah.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SunanIbnMajah/Sunan-Ibn-Majah.pdf" target="_blank" class="book-link"><strong>Sunan Ibn Majah</strong></a>
  <span class="book-author">— Imam Ibn Majah</span>
  <span v-if="getStatus('https://archive.org/download/SunanIbnMajah/Sunan-Ibn-Majah.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

### Other Hadith Books

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/RiyadUsSaliheenArabicEnglish/Riyad-us-Saliheen-Arabic-English.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/RiyadUsSaliheenArabicEnglish/Riyad-us-Saliheen-Arabic-English.pdf" target="_blank" class="book-link"><strong>Riyadh as-Salihin (Gardens of the Righteous)</strong></a>
  <span class="book-author">— Imam an-Nawawi</span>
  <span v-if="getStatus('https://archive.org/download/RiyadUsSaliheenArabicEnglish/Riyad-us-Saliheen-Arabic-English.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/hadith/the-collection-of-an-nawawi-40-hadith.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/hadith/the-collection-of-an-nawawi-40-hadith.pdf" target="_blank" class="book-link"><strong>40 Hadith of Imam Nawawi</strong></a>
  <span class="book-author">— Imam an-Nawawi</span>
  <span v-if="getStatus('https://islamicstudies.info/hadith/the-collection-of-an-nawawi-40-hadith.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/hadith/110-Ahadith-Qudsi.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/hadith/110-Ahadith-Qudsi.pdf" target="_blank" class="book-link"><strong>110 Ahadith Qudsi</strong></a>
  <span class="book-author">— Compiled by various scholars</span>
  <span v-if="getStatus('https://islamicstudies.info/hadith/110-Ahadith-Qudsi.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/MuwattaMalik/Muwatta-Malik.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/MuwattaMalik/Muwatta-Malik.pdf" target="_blank" class="book-link"><strong>Muwatta Imam Malik</strong></a>
  <span class="book-author">— Imam Malik ibn Anas</span>
  <span v-if="getStatus('https://archive.org/download/MuwattaMalik/Muwatta-Malik.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/BulughAlMaram/Bulugh-al-Maram.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/BulughAlMaram/Bulugh-al-Maram.pdf" target="_blank" class="book-link"><strong>Bulugh al-Maram</strong></a>
  <span class="book-author">— Ibn Hajar al-Asqalani</span>
  <span v-if="getStatus('https://archive.org/download/BulughAlMaram/Bulugh-al-Maram.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Aqeedah (Islamic Creed)

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Kitab_at_Tawheed.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Kitab_at_Tawheed.pdf" target="_blank" class="book-link"><strong>Kitab at-Tawheed</strong></a>
  <span class="book-author">— Muhammad ibn Abdul Wahhab</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Kitab_at_Tawheed.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/AqeedahTahawiyyah/Aqeedah-Tahawiyyah.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/AqeedahTahawiyyah/Aqeedah-Tahawiyyah.pdf" target="_blank" class="book-link"><strong>Al-Aqeedah Al-Tahawiyyah</strong></a>
  <span class="book-author">— Imam at-Tahawi</span>
  <span v-if="getStatus('https://archive.org/download/AqeedahTahawiyyah/Aqeedah-Tahawiyyah.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/AqidahWasitiyyah/Aqidah-Wasitiyyah.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/AqidahWasitiyyah/Aqidah-Wasitiyyah.pdf" target="_blank" class="book-link"><strong>Al-Aqeedah Al-Wasitiyyah</strong></a>
  <span class="book-author">— Ibn Taymiyyah</span>
  <span v-if="getStatus('https://archive.org/download/AqidahWasitiyyah/Aqidah-Wasitiyyah.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Taqwiyat-ul-Iman.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Taqwiyat-ul-Iman.pdf" target="_blank" class="book-link"><strong>Taqwiyat ul-Iman (Strengthening of the Faith)</strong></a>
  <span class="book-author">— Shah Ismail Shaheed</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Taqwiyat-ul-Iman.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/FundamentalsOfTawheed/Fundamentals-of-Tawheed.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/FundamentalsOfTawheed/Fundamentals-of-Tawheed.pdf" target="_blank" class="book-link"><strong>The Fundamentals of Tawheed</strong></a>
  <span class="book-author">— Dr. Abu Ameenah Bilal Philips</span>
  <span v-if="getStatus('https://archive.org/download/FundamentalsOfTawheed/Fundamentals-of-Tawheed.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/understandingislam.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/understandingislam.htm" target="_blank" class="book-link"><strong>Towards Understanding Islam</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/understandingislam.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/ThreeeFundamentalPrinciples/Three-Fundamental-Principles.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/ThreeeFundamentalPrinciples/Three-Fundamental-Principles.pdf" target="_blank" class="book-link"><strong>The Three Fundamental Principles</strong></a>
  <span class="book-author">— Muhammad ibn Abdul Wahhab</span>
  <span v-if="getStatus('https://archive.org/download/ThreeeFundamentalPrinciples/Three-Fundamental-Principles.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Fiqh (Islamic Jurisprudence)

### General Fiqh

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/subjects/fiqh/fiqh_us_sunnah/') || 'neutral'"></span>
  <a href="https://islamicstudies.info/subjects/fiqh/fiqh_us_sunnah/" target="_blank" class="book-link"><strong>Fiqh us-Sunnah (Online Reader)</strong></a>
  <span class="book-author">— Sayyid Sabiq</span>
  <span v-if="getStatus('https://islamicstudies.info/subjects/fiqh/fiqh_us_sunnah/') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/halal-haram.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/halal-haram.htm" target="_blank" class="book-link"><strong>The Lawful and Prohibited in Islam</strong></a>
  <span class="book-author">— Yusuf al-Qaradawi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/halal-haram.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/subjects/fiqh/A_Guide_To_Prayer_In_Islam.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/subjects/fiqh/A_Guide_To_Prayer_In_Islam.pdf" target="_blank" class="book-link"><strong>A Guide to Prayer in Islam</strong></a>
  <span class="book-author">— M. Abdul Karim Saqib</span>
  <span v-if="getStatus('https://islamicstudies.info/subjects/fiqh/A_Guide_To_Prayer_In_Islam.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/TheProphetsMethodOfCorrectingPeoplesMistakes/Prophet-Method-Correcting-Peoples-Mistakes.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/TheProphetsMethodOfCorrectingPeoplesMistakes/Prophet-Method-Correcting-Peoples-Mistakes.pdf" target="_blank" class="book-link"><strong>The Prophet's Method of Correcting People's Mistakes</strong></a>
  <span class="book-author">— Muhammad Salih al-Munajjid</span>
  <span v-if="getStatus('https://archive.org/download/TheProphetsMethodOfCorrectingPeoplesMistakes/Prophet-Method-Correcting-Peoples-Mistakes.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/fiqhalzakah_vol1.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/fiqhalzakah_vol1.pdf" target="_blank" class="book-link"><strong>Fiqh al-Zakah Vol. 1</strong></a>
  <span class="book-author">— Yusuf al-Qaradawi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/fiqhalzakah_vol1.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/fiqhalzakah_vol2.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/fiqhalzakah_vol2.pdf" target="_blank" class="book-link"><strong>Fiqh al-Zakah Vol. 2</strong></a>
  <span class="book-author">— Yusuf al-Qaradawi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/fiqhalzakah_vol2.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

### Purification & Prayer

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Khushu.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Khushu.pdf" target="_blank" class="book-link"><strong>33 Ways of Developing Khushu in Salah</strong></a>
  <span class="book-author">— Muhammad Salih al-Munajjid</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Khushu.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/SifatSalatAnNabi/Sifat-Salat-an-Nabi.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/SifatSalatAnNabi/Sifat-Salat-an-Nabi.pdf" target="_blank" class="book-link"><strong>The Prophet's Prayer Described</strong></a>
  <span class="book-author">— Sheikh al-Albani</span>
  <span v-if="getStatus('https://archive.org/download/SifatSalatAnNabi/Sifat-Salat-an-Nabi.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Seerah (Prophet's Biography)

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/ArRaheeqAlMakhtum_201407/Ar-Raheeq-Al-Makhtum.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/ArRaheeqAlMakhtum_201407/Ar-Raheeq-Al-Makhtum.pdf" target="_blank" class="book-link"><strong>The Sealed Nectar (Ar-Raheeq Al-Makhtum)</strong></a>
  <span class="book-author">— Safiur-Rahman Mubarakpuri</span>
  <span v-if="getStatus('https://archive.org/download/ArRaheeqAlMakhtum_201407/Ar-Raheeq-Al-Makhtum.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%201.pdf') || 'neutral'"></span>
  <a href="https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%201.pdf" target="_blank" class="book-link"><strong>Al-Sira Al-Nabawiyya Vol. 1</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%201.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%202.pdf') || 'neutral'"></span>
  <a href="https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%202.pdf" target="_blank" class="book-link"><strong>Al-Sira Al-Nabawiyya Vol. 2</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%202.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%203.pdf') || 'neutral'"></span>
  <a href="https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%203.pdf" target="_blank" class="book-link"><strong>Al-Sira Al-Nabawiyya Vol. 3</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%203.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%204.pdf') || 'neutral'"></span>
  <a href="https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%204.pdf" target="_blank" class="book-link"><strong>Al-Sira Al-Nabawiyya Vol. 4</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://ia803208.us.archive.org/11/items/AlSiraAlNabawiyya4VolumeSet/Al-Sira%20al-Nabawiyya%20Vol%204.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/history/seerah/Muhammad-The-Ideal-Prophet.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/history/seerah/Muhammad-The-Ideal-Prophet.pdf" target="_blank" class="book-link"><strong>Muhammad: The Ideal Prophet</strong></a>
  <span class="book-author">— Syed Sulaiman Nadvi</span>
  <span v-if="getStatus('https://islamicstudies.info/history/seerah/Muhammad-The-Ideal-Prophet.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/history/seerah/mercyformankind.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/history/seerah/mercyformankind.htm" target="_blank" class="book-link"><strong>Mercy for Mankind (Rahmatul-lil-Alameen)</strong></a>
  <span class="book-author">— Qadi Muhammad Sulaiman Salman</span>
  <span v-if="getStatus('https://islamicstudies.info/history/seerah/mercyformankind.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/WhenTheMoonSplit/When-The-Moon-Split.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/WhenTheMoonSplit/When-The-Moon-Split.pdf" target="_blank" class="book-link"><strong>When the Moon Split</strong></a>
  <span class="book-author">— Safiur-Rahman Mubarakpuri</span>
  <span v-if="getStatus('https://archive.org/download/WhenTheMoonSplit/When-The-Moon-Split.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Spirituality & Self-Purification

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/purification-of-the-soul/Purification-of-the-Soul.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/purification-of-the-soul/Purification-of-the-Soul.pdf" target="_blank" class="book-link"><strong>Purification of the Soul</strong></a>
  <span class="book-author">— Ibn Rajab al-Hanbali, Ibn al-Qayyim, al-Ghazali</span>
  <span v-if="getStatus('https://archive.org/download/purification-of-the-soul/Purification-of-the-Soul.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Self_Development.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Self_Development.htm" target="_blank" class="book-link"><strong>Self Development</strong></a>
  <span class="book-author">— Khurram Murad</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Self_Development.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/In_the_Early_Hours.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/In_the_Early_Hours.htm" target="_blank" class="book-link"><strong>In the Early Hours</strong></a>
  <span class="book-author">— Khurram Murad</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/In_the_Early_Hours.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/DontBeSad/Dont-Be-Sad.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/DontBeSad/Dont-Be-Sad.pdf" target="_blank" class="book-link"><strong>Don't Be Sad (La Tahzan)</strong></a>
  <span class="book-author">— Aaidh ibn Abdullah al-Qarni</span>
  <span v-if="getStatus('https://archive.org/download/DontBeSad/Dont-Be-Sad.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/patience-and-gratitude-ibn-qayyim/Patience-and-Gratitude-Ibn-Qayyim.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/patience-and-gratitude-ibn-qayyim/Patience-and-Gratitude-Ibn-Qayyim.pdf" target="_blank" class="book-link"><strong>Patience and Gratitude (Uddat al-Sabirin)</strong></a>
  <span class="book-author">— Ibn al-Qayyim</span>
  <span v-if="getStatus('https://archive.org/download/patience-and-gratitude-ibn-qayyim/Patience-and-Gratitude-Ibn-Qayyim.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/DiseasesOfTheHeartAndTheirCures/Diseases-of-the-Heart-and-Their-Cures.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/DiseasesOfTheHeartAndTheirCures/Diseases-of-the-Heart-and-Their-Cures.pdf" target="_blank" class="book-link"><strong>Diseases of the Heart and Their Cures</strong></a>
  <span class="book-author">— Ibn Taymiyyah</span>
  <span v-if="getStatus('https://archive.org/download/DiseasesOfTheHeartAndTheirCures/Diseases-of-the-Heart-and-Their-Cures.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Duas & Supplications

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/HisnulMuslimFortressOfTheMuslim/Hisnul-Muslim-Fortress-Of-The-Muslim.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/HisnulMuslimFortressOfTheMuslim/Hisnul-Muslim-Fortress-Of-The-Muslim.pdf" target="_blank" class="book-link"><strong>Fortress of the Muslim (Hisnul Muslim)</strong></a>
  <span class="book-author">— Sa'id ibn Wahf al-Qahtani</span>
  <span v-if="getStatus('https://archive.org/download/HisnulMuslimFortressOfTheMuslim/Hisnul-Muslim-Fortress-Of-The-Muslim.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Duas.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Duas.pdf" target="_blank" class="book-link"><strong>A List of Comprehensive Duas</strong></a>
  <span class="book-author">— Various Scholars</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Duas.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Ruqyah-by-Life-With-Allah.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Ruqyah-by-Life-With-Allah.pdf" target="_blank" class="book-link"><strong>Ruqyah: Remedy from Quran & Sunnah</strong></a>
  <span class="book-author">— Life With Allah</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Ruqyah-by-Life-With-Allah.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Islamic History

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/history/prophets/stories-of-the-prophets.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/history/prophets/stories-of-the-prophets.htm" target="_blank" class="book-link"><strong>Stories of the Prophets (Qasas ul-Anbiya)</strong></a>
  <span class="book-author">— Ibn Kathir</span>
  <span v-if="getStatus('https://islamicstudies.info/history/prophets/stories-of-the-prophets.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/history/companions/companions.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/history/companions/companions.pdf" target="_blank" class="book-link"><strong>Biographies of the Companions (Sahabah)</strong></a>
  <span class="book-author">— Various Sources</span>
  <span v-if="getStatus('https://islamicstudies.info/history/companions/companions.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/history/companions/Great_Women_of_Islam.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/history/companions/Great_Women_of_Islam.pdf" target="_blank" class="book-link"><strong>Great Women of Islam</strong></a>
  <span class="book-author">— Mahmood Ahmad Ghadanfar</span>
  <span v-if="getStatus('https://islamicstudies.info/history/companions/Great_Women_of_Islam.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://archive.org/download/TheHistoryOfTheKhalifahsWhoTookTheRightWay/History-of-the-Khalifahs.pdf') || 'neutral'"></span>
  <a href="https://archive.org/download/TheHistoryOfTheKhalifahsWhoTookTheRightWay/History-of-the-Khalifahs.pdf" target="_blank" class="book-link"><strong>History of the Khalifahs</strong></a>
  <span class="book-author">— Jalaluddin as-Suyuti</span>
  <span v-if="getStatus('https://archive.org/download/TheHistoryOfTheKhalifahsWhoTookTheRightWay/History-of-the-Khalifahs.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/History_Of_Revivalist_Movement.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/History_Of_Revivalist_Movement.htm" target="_blank" class="book-link"><strong>History of Revivalist Movement</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/History_Of_Revivalist_Movement.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Family & Women

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/family_life_in_Islam.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/family_life_in_Islam.htm" target="_blank" class="book-link"><strong>Family Life in Islam</strong></a>
  <span class="book-author">— Khurshid Ahmad</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/family_life_in_Islam.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Rights_of_Spouses.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Rights_of_Spouses.htm" target="_blank" class="book-link"><strong>Rights and Duties of Spouses</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Rights_of_Spouses.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/The_Ideal_Muslim.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/The_Ideal_Muslim.htm" target="_blank" class="book-link"><strong>The Ideal Muslim</strong></a>
  <span class="book-author">— Muhammad Ali al-Hashimi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/The_Ideal_Muslim.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/ideal_muslimah.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/ideal_muslimah.htm" target="_blank" class="book-link"><strong>The Ideal Muslimah</strong></a>
  <span class="book-author">— Muhammad Ali al-Hashimi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/ideal_muslimah.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/purdah_status_women_islam.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/purdah_status_women_islam.pdf" target="_blank" class="book-link"><strong>Hijab and the Status of Woman in Islam</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/purdah_status_women_islam.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Kindness-To-Parents.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Kindness-To-Parents.pdf" target="_blank" class="book-link"><strong>Kindness to Parents</strong></a>
  <span class="book-author">— Abdul Malik al-Qasim</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Kindness-To-Parents.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Da'wah & Introduction to Islam

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/islam-guide.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/islam-guide.pdf" target="_blank" class="book-link"><strong>A Brief Illustrated Guide to Islam</strong></a>
  <span class="book-author">— I.A. Ibrahim</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/islam-guide.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/bible-quran-science.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/bible-quran-science.pdf" target="_blank" class="book-link"><strong>The Bible, The Quran and Science</strong></a>
  <span class="book-author">— Maurice Bucaille</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/bible-quran-science.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Dawah-Guide.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Dawah-Guide.pdf" target="_blank" class="book-link"><strong>Dawah Guide</strong></a>
  <span class="book-author">— IERA</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Dawah-Guide.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Dawah_among_Non_Muslims.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Dawah_among_Non_Muslims.htm" target="_blank" class="book-link"><strong>Da'wah Among Non-Muslims in the West</strong></a>
  <span class="book-author">— Khurram Murad</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Dawah_among_Non_Muslims.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Islam_the_Misunderstood_Religion.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Islam_the_Misunderstood_Religion.pdf" target="_blank" class="book-link"><strong>Islam: The Misunderstood Religion</strong></a>
  <span class="book-author">— Muhammad Qutb</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Islam_the_Misunderstood_Religion.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Islamic Economics & Finance

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Economic_System_Of_Islam.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Economic_System_Of_Islam.pdf" target="_blank" class="book-link"><strong>Economic System of Islam</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Economic_System_Of_Islam.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/economicproblems.htm') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/economicproblems.htm" target="_blank" class="book-link"><strong>The Economic Problem of Man and Its Islamic Solution</strong></a>
  <span class="book-author">— Abul A'la Maududi</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/economicproblems.htm') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

<div class="book-item">
  <span v-if="isCheckingEnabled" class="status-dot" :class="getStatus('https://islamicstudies.info/literature/Islamic_Finance.pdf') || 'neutral'"></span>
  <a href="https://islamicstudies.info/literature/Islamic_Finance.pdf" target="_blank" class="book-link"><strong>Notes on Islamic Finance</strong></a>
  <span class="book-author">— Various Scholars</span>
  <span v-if="getStatus('https://islamicstudies.info/literature/Islamic_Finance.pdf') === 'dead'" class="dead-notice">[link may be dead]</span>
</div>

---

## Notes

- All links point to external resources. Please verify the content before use.
- For academic study, consider purchasing physical copies to support authors and publishers.
- If you find a book valuable, share it with others. May Allah accept it as Sadaqah Jariyah.
- Dead links will be updated periodically. Your reports help us maintain this library.
