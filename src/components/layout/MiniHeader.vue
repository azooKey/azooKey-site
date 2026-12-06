<template>
  <header class="site-header">
    <div class="site-shell header-inner">
      <AppIcon />

      <nav
        class="platform-links"
        :class="{ 'has-selection': selectedIndex >= 0 }"
        :style="{
          '--segment-count': sections.length,
          '--selected-index': Math.max(selectedIndex, 0)
        }"
        aria-label="製品と技術"
      >
        <router-link v-for="section in sections" :key="section.name" :to="{ name: section.name }">
          {{ section.label }}
        </router-link>
      </nav>

      <nav class="header-links" aria-label="サポート">
        <router-link to="/QA">Q&amp;A</router-link>
        <a class="header-github" :href="githubUrl"> GitHub <span aria-hidden="true">↗</span> </a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import AppIcon from '../ui/AppIcon.vue'
import { desktopRepository, iosRepository, zenzaiRepository } from '../../constants/navLinks'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const sections = [
  { name: 'Main', label: 'iOS', repository: iosRepository },
  { name: 'Desktop', label: 'macOS', repository: desktopRepository },
  { name: 'Zenzai', label: 'Zenzai', repository: zenzaiRepository }
]

const route = useRoute()
const selectedIndex = computed(() => sections.findIndex((section) => section.name === route.name))
const githubUrl = computed(() => sections[selectedIndex.value]?.repository ?? iosRepository)
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 20;
  background: rgba(252, 250, 249, 0.95);
  border-bottom: 1px solid var(--site-line);
  backdrop-filter: blur(18px);
}

.header-inner {
  height: calc(var(--site-header-height) - 1px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  justify-items: start;
  gap: 16px;
}

.platform-links,
.header-links {
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  font-weight: 650;
}

.platform-links {
  --platform-inset: 4px;
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: repeat(var(--segment-count), minmax(0, 1fr));
  width: 210px;
  padding: var(--platform-inset);
  border: 1px solid var(--site-line);
  border-radius: 100px;
  background: var(--site-paper);
}

.platform-links::before {
  position: absolute;
  z-index: -1;
  inset-block: var(--platform-inset);
  inset-inline-start: var(--platform-inset);
  width: calc((100% - 2 * var(--platform-inset)) / var(--segment-count));
  border-radius: 100px;
  background: var(--site-ink);
  opacity: 0;
  transform: translateX(calc(100% * var(--selected-index)));
  transition:
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 140ms ease;
  content: '';
}

.platform-links.has-selection::before {
  opacity: 1;
}

.header-links {
  justify-self: end;
  gap: clamp(16px, 3vw, 32px);
  white-space: nowrap;
}

.platform-links a,
.header-links a {
  color: var(--site-muted);
  text-decoration: none;
}

.platform-links a {
  padding-block: 6px;
  border-radius: 100px;
  transition: color 140ms ease;
}

.platform-links a.router-link-exact-active {
  color: white;
}

.platform-links a:not(.router-link-exact-active):hover,
.header-links a:hover,
.header-links a.router-link-exact-active {
  color: var(--site-accent);
}

.header-github span {
  margin-left: 0.15em;
}

@media (max-width: 560px) {
  .header-inner {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 50px minmax(0, 1fr);
    gap: 0 12px;
    padding-bottom: 8px;
  }

  .platform-links {
    grid-row: 2;
    grid-column: 1 / -1;
    justify-self: center;
    width: min(100%, 420px);
  }

  .platform-links a,
  .header-links a {
    display: grid;
    min-height: 44px;
    place-items: center;
  }

  .header-links {
    grid-row: 1;
    grid-column: 2;
  }

  .header-links a {
    min-width: 44px;
  }

  .header-links .header-github {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .platform-links::before,
  .platform-links a {
    transition: none;
  }
}
</style>
