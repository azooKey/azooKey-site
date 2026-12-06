<template>
  <router-link to="/" class="site-brand" aria-label="azooKey">
    <img src="/static/assets/azooKeyLogo.png" alt="" width="32" height="32" />
    <span>azooKey</span>
  </router-link>
</template>

<style scoped>
.site-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  width: max-content;
  color: var(--site-ink);
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.055em;
  text-decoration: none;
}

.site-brand:hover {
  color: var(--site-accent);
}

img {
  display: block;
  border: 1px solid var(--site-line);
  border-radius: 9px;
}
</style>
