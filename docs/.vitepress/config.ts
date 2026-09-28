import { defineConfig } from 'vitepress'

const FONTS = 'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Figtree:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap'

const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%239A3B78' d='M23 12L19.78 15.22L19.78 19.78L15.22 19.78L12 23L8.78 19.78L4.22 19.78L4.22 15.22L1 12L4.22 8.78L4.22 4.22L8.78 4.22L12 1L15.22 4.22L19.78 4.22L19.78 8.78Z'/%3E%3Ccircle cx='12' cy='12' r='4.4' fill='%23F6F4EE'/%3E%3C/svg%3E"

// Runs before VitePress's own dark-mode script: the shared sakina-theme wins, the page gets
// data-theme for the shared colours, and a reader who chose Arabic on another project lands
// on the Arabic home page.
const SHARED_SETTINGS = `;(function () {
  try {
    var d = document.documentElement, K = 'vitepress-theme-appearance', t = localStorage.getItem('sakina-theme')
    if (t === 'dark' || t === 'light') localStorage.setItem(K, t)
    var p = localStorage.getItem(K) || 'auto'
    var dark = p === 'auto' ? matchMedia('(prefers-color-scheme: dark)').matches : p === 'dark'
    d.setAttribute('data-theme', dark ? 'dark' : 'light')
    var b = '/The-Islamic-Index/', path = location.pathname
    if ((path === b || path === b + 'index.html') && localStorage.getItem('sakina-lang') === 'ar' && document.referrer.indexOf(location.host + b) < 0) location.replace(b + 'ar/')
  } catch (e) {}
})()`

export default defineConfig({
  title: 'The Islamic Index',
  description: 'An organized hub of Islamic online resources.',
  base: '/The-Islamic-Index/',

  // Sakīna, the design shared by all the Islamic Projects: one font set, one favicon,
  // and the reader's theme and language carried over from the other projects.
  head: [
    ['link', { rel: 'icon', href: FAVICON }],
    ['meta', { name: 'theme-color', content: '#F6F4EE' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: FONTS }],
    ['script', {}, SHARED_SETTINGS]
  ],

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'About Us', link: '/about-us/', activeMatch: '/about-us/' },
          { text: 'Contact Us', link: '/contact-us/', activeMatch: '/contact-us/' }
        ],
        sidebar: {
          '/topics/quran/': [
            {
              text: 'Quran',
              items: [
                { text: 'All in One', link: '/topics/quran/#all-in-one' },
                { text: 'Read and Listen', link: '/topics/quran/#read-and-listen' },
                { text: 'Read - Text Focused', link: '/topics/quran/#read-text-focused' },
                { text: 'Listen - Audio Focused', link: '/topics/quran/#listen-audio-focused' },
                { text: 'Study', link: '/topics/quran/#study' },
                { text: 'Notes', link: '/topics/quran/#notes' }
              ]
            }
          ],
          '/topics/hadith/': [
            {
              text: 'Hadith',
              items: [
                { text: 'All-in-One Collections', link: '/topics/hadith/#all-in-one-hadith-collections' },
                { text: 'Major Collections', link: '/topics/hadith/#major-hadith-collections' },
                { text: 'Specialized Resources', link: '/topics/hadith/#specialized-hadith-resources' },
                { text: 'Study & Verification', link: '/topics/hadith/#hadith-study-verification' },
                { text: 'Notes', link: '/topics/hadith/#notes' }
              ]
            }
          ],
          '/topics/islamic-learning/': [
            {
              text: 'Islamic Learning',
              items: [
                { text: 'Online Academies', link: '/topics/islamic-learning/#online-islamic-academies' },
                { text: 'Free Resources', link: '/topics/islamic-learning/#free-learning-resources' },
                { text: 'Arabic Language', link: '/topics/islamic-learning/#arabic-language-learning' },
                { text: 'Youth & Children', link: '/topics/islamic-learning/#youth-children-s-education' },
                { text: 'Specialized Study', link: '/topics/islamic-learning/#specialized-study-areas' },
                { text: 'Notes', link: '/topics/islamic-learning/#notes' }
              ]
            }
          ],
          '/topics/fatwa-qna/': [
            {
              text: 'Fatwa & Q&A',
              items: [
                { text: 'Major Platforms', link: '/topics/fatwa-qna/#major-fatwa-platforms' },
                { text: 'Specialized Q&A', link: '/topics/fatwa-qna/#specialized-q-a-platforms' },
                { text: 'By Category', link: '/topics/fatwa-qna/#fatwa-by-category' },
                { text: 'Multi-Madhab', link: '/topics/fatwa-qna/#multi-madhab-resources' },
                { text: 'Notes', link: '/topics/fatwa-qna/#notes' }
              ]
            }
          ],
          '/topics/audio-lectures/': [
            {
              text: 'Audio & Lectures',
              items: [
                { text: 'Quran Recitations', link: '/topics/audio-lectures/#quran-recitations' },
                { text: 'Lectures & Podcasts', link: '/topics/audio-lectures/#islamic-lectures-podcasts' },
                { text: 'Popular Scholars', link: '/topics/audio-lectures/#popular-scholars-speakers' },
                { text: 'Thematic Content', link: '/topics/audio-lectures/#thematic-audio-content' },
                { text: 'Adhaan & Duas', link: '/topics/audio-lectures/#adhaan-duas' },
                { text: 'Mobile Apps', link: '/topics/audio-lectures/#mobile-apps-for-audio' },
                { text: 'Notes', link: '/topics/audio-lectures/#notes' }
              ]
            }
          ],
          '/topics/islamic-books/': [
            {
              text: 'Islamic Books',
              items: [
                { text: 'Comprehensive Libraries', link: '/topics/islamic-books/#comprehensive-islamic-libraries' },
                { text: 'Quran & Tafsir', link: '/topics/islamic-books/#quran-tafsir-books' },
                { text: 'Hadith Books', link: '/topics/islamic-books/#hadith-books' },
                { text: 'Fiqh & Law', link: '/topics/islamic-books/#fiqh-islamic-law' },
                { text: 'Seerah', link: '/topics/islamic-books/#seerah-prophet-s-biography' },
                { text: 'For New Muslims', link: '/topics/islamic-books/#books-for-new-muslims' },
                { text: 'Notes', link: '/topics/islamic-books/#notes' }
              ]
            }
          ],
          '/topics/islamic-history/': [
            {
              text: 'Islamic History',
              items: [
                { text: 'Seerah', link: '/topics/islamic-history/#seerah-life-of-prophet-muhammad-ﷺ' },
                { text: 'The Companions', link: '/topics/islamic-history/#the-companions-sahaba' },
                { text: 'Stories of Prophets', link: '/topics/islamic-history/#stories-of-the-prophets' },
                { text: 'Civilization & Empire', link: '/topics/islamic-history/#islamic-civilization-empire' },
                { text: 'Science & Scholars', link: '/topics/islamic-history/#islamic-science-scholars' },
                { text: 'Notes', link: '/topics/islamic-history/#notes' }
              ]
            }
          ],
          '/topics/prayer-tools/': [
            {
              text: 'Prayer & Daily Tools',
              items: [
                { text: 'Prayer Times & Qibla', link: '/topics/prayer-tools/#prayer-times-qibla' },
                { text: 'Adhaan', link: '/topics/prayer-tools/#adhaan-call-to-prayer' },
                { text: 'Islamic Calendar', link: '/topics/prayer-tools/#islamic-calendar-hijri' },
                { text: 'Zakat Calculator', link: '/topics/prayer-tools/#zakat-calculator' },
                { text: 'Duas & Supplications', link: '/topics/prayer-tools/#duas-supplications' },
                { text: 'Hajj & Umrah', link: '/topics/prayer-tools/#hajj-umrah-planning' },
                { text: 'Notes', link: '/topics/prayer-tools/#notes' }
              ]
            }
          ],
          '/topics/islamic-lifestyle/': [
            {
              text: 'Islamic Lifestyle',
              items: [
                { text: 'Family & Marriage', link: '/topics/islamic-lifestyle/#family-marriage' },
                { text: 'Parenting', link: '/topics/islamic-lifestyle/#parenting-children' },
                { text: 'Islamic Finance', link: '/topics/islamic-lifestyle/#islamic-finance' },
                { text: 'Women in Islam', link: '/topics/islamic-lifestyle/#women-in-islam' },
                { text: 'Youth & Self-Development', link: '/topics/islamic-lifestyle/#youth-self-development' },
                { text: 'Health & Wellness', link: '/topics/islamic-lifestyle/#health-wellness' },
                { text: 'New Muslims', link: '/topics/islamic-lifestyle/#new-muslims' },
                { text: 'Notes', link: '/topics/islamic-lifestyle/#notes' }
              ]
            }
          ],
          '/topics/books-library/': [
            {
              text: 'Books Library',
              items: [
                { text: 'Quran & Tafsir', link: '/topics/books-library/#quran-tafsir' },
                { text: 'Hadith Collections', link: '/topics/books-library/#hadith-collections' },
                { text: 'Aqeedah (Creed)', link: '/topics/books-library/#aqeedah-islamic-creed' },
                { text: 'Fiqh (Jurisprudence)', link: '/topics/books-library/#fiqh-islamic-jurisprudence' },
                { text: 'Seerah (Prophet\'s Life)', link: '/topics/books-library/#seerah-prophet-s-biography' },
                { text: 'Spirituality', link: '/topics/books-library/#spirituality-self-purification' },
                { text: 'Duas & Supplications', link: '/topics/books-library/#duas-supplications' },
                { text: 'Islamic History', link: '/topics/books-library/#islamic-history' },
                { text: 'Family & Women', link: '/topics/books-library/#family-women' },
                { text: 'Da\'wah', link: '/topics/books-library/#da-wah-introduction-to-islam' },
                { text: 'Islamic Economics', link: '/topics/books-library/#islamic-economics-finance' }
              ]
            }
          ]
        }
      }
    },
    ar: {
      label: 'العربية',
      lang: 'ar',
      dir: 'rtl',
      title: 'الفهرس الإسلامي',
      description: 'موارد إسلامية مختلفة و متنوعة في مكان واحد',
      themeConfig: {
        outline: { label: 'في هذه الصفحة' },
        nav: [
          { text: 'من نحن', link: '/ar/about-us/', activeMatch: '/ar/about-us/' },
          { text: 'تواصل معنا', link: '/ar/contact-us/', activeMatch: '/ar/contact-us/' }
        ],
        sidebar: {
          '/ar/topics/quran/': [
            {
              text: 'القرآن الكريم',
              items: [
                { text: 'قراءة والاستماع', link: '/ar/topics/quran/#قراءة-والاستماع-إلى-القرآن-الكريم-عبر-الإنترنت' },
                { text: 'قراءة (نص)', link: '/ar/topics/quran/#قراءة-القرآن-الكريم-تركيز-على-النص' },
                { text: 'استماع (صوت)', link: '/ar/topics/quran/#الاستماع-إلى-القرآن-الكريم-عبر-الإنترنت' },
                { text: 'أدوات الدراسة', link: '/ar/topics/quran/#أدوات-الدراسة-اللغة-العربية-الإعراب-والتحليل' },
                { text: 'ملاحظات', link: '/ar/topics/quran/#ملاحظات' }
              ]
            }
          ]
        },
        notFound: {
          title: 'الصفحة غير موجودة',
          quote: 'لم نتمكن من العثور على الصفحة',
          linkText: 'العودة إلى الصفحة الرئيسية',
          linkLabel: 'العودة إلى الصفحة الرئيسية'
        },
        editLink: {
          pattern: 'https://github.com/HusseinBenz/The-Islamic-Index/',
          text: 'حرّر هذه الصفحة على GitHub'
        }
      }
    }
  },

  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: '' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/HusseinBenz/The-Islamic-Index' }
    ],

    editLink: {
      pattern: 'https://github.com/HusseinBenz/The-Islamic-Index/',
      text: 'Edit this page on GitHub'
    }
  }
})
