<template>
  <a :href="appStoreUrl" class="app-store-link">
    <img
      src="/static/assets/AppStore_badge_jp.svg"
      alt="App Storeからダウンロード"
      width="136"
      height="50"
    />
  </a>
</template>

<script setup lang="ts">
import { appStoreUrl } from '../../constants/navLinks'
</script>

<style scoped>
.app-store-link {
  display: inline-flex;
  border-radius: 8px;
}

.app-store-link:hover {
  opacity: 0.84;
}

img {
  display: block;
}
</style>
