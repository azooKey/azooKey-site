<template>
  <MiniHeader />
  <router-view />
</template>

<script lang="ts" setup>
import { useHead, useSeoMeta } from '@unhead/vue'
import { useRoute } from 'vue-router'
import MiniHeader from './components/layout/MiniHeader.vue'
import './styles/product.css'

const route = useRoute()

useHead({
  link: [{ rel: 'canonical', href: () => new URL(route.path, 'https://azookey.com').href }],
  titleTemplate: '%s azooKey - 自由自在なキーボードアプリ'
})
useSeoMeta({
  ogSiteName: 'azooKey - 自由自在なキーボードアプリ',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterCreator: '@azooKey_dev'
})
</script>

<style>
:root {
  --site-bg: #fcfaf9;
  --site-paper: #f5f0ef;
  --site-ink: #261b25;
  --site-muted: #625762;
  --site-accent: #762949;
  --site-line: #e8dfe4;
  --site-header-height: 80px;
}

@media (max-width: 560px) {
  :root {
    --site-header-height: 116px;
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--site-bg);
  color: var(--site-ink);
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Hiragino Sans',
    'Yu Gothic',
    Meiryo,
    sans-serif;
  line-height: 1.65;
  text-align: center;
  word-break: auto-phrase;
  -webkit-font-smoothing: antialiased;
}

:focus-visible {
  outline: 2px solid var(--site-accent);
  outline-offset: 4px;
}

.site-shell {
  width: min(1200px, calc(100% - clamp(32px, 8vw, 112px)));
  margin-inline: auto;
}
</style>
