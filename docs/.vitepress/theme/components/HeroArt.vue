<script setup lang="ts">
// Home hero art: an arched window holding a small stack of index cards,
// with the seven Islamic Projects as stars along the arch.
const colours = ['qna', 'cal', 'hadith', 'index', 'jinn', 'adhan', 'fiqh']
const stars = colours.map((c, i) => {
  const a = ((168 - i * 26) * Math.PI) / 180 // spread over the arch, centre (160, 168), radius 128
  return { x: 160 + Math.cos(a) * 128, y: 168 - Math.sin(a) * 128, c: `var(--${c})` }
})
const cards = [
  { y: 176, r: -4, tile: 'var(--qna)', w: 118 },
  { y: 238, r: 3, tile: 'var(--hadith)', w: 92 },
  { y: 300, r: -2, tile: 'var(--index)', w: 132 }
]
</script>

<template>
  <div class="ix-art" aria-hidden="true">
    <svg viewBox="0 0 320 390">
      <path class="ix-art__arch" d="M24 386V168a136 136 0 0 1 272 0v218Z" />
      <path class="ix-art__frame" d="M40 370V170a120 120 0 0 1 240 0v200Z" />
      <g v-for="(s, i) in stars" :key="i" class="ix-art__star" :style="{ animationDelay: i * 0.35 + 's' }">
        <circle :cx="s.x" :cy="s.y" r="5" :style="{ fill: s.c }" />
      </g>
      <g v-for="(c, i) in cards" :key="'c' + i" class="ix-art__card" :style="{ animationDelay: i * 0.6 + 's' }">
        <g :transform="`rotate(${c.r} 160 ${c.y + 24})`">
          <rect x="70" :y="c.y" width="180" height="50" rx="14" />
          <path class="ix-art__tile" :d="`M86 ${c.y + 38}v-16a9 9 0 0 1 18 0v16Z`" :style="{ fill: c.tile }" />
          <line class="ix-art__line" x1="116" :y1="c.y + 20" :x2="116 + c.w" :y2="c.y + 20" />
          <line class="ix-art__line ix-art__line--soft" x1="116" :y1="c.y + 32" :x2="116 + c.w * 0.62" :y2="c.y + 32" />
        </g>
      </g>
      <g class="ix-art__key" transform="translate(160 118)">
        <path class="sk-slow-spin" d="M11 0L7.78 3.22L7.78 7.78L3.22 7.78L0 11L-3.22 7.78L-7.78 7.78L-7.78 3.22L-11 0L-7.78 -3.22L-7.78 -7.78L-3.22 -7.78L0 -11L3.22 -7.78L7.78 -7.78L7.78 -3.22Z" />
      </g>
    </svg>
  </div>
</template>
