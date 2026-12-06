<template>
  <footer class="site-footer">
    <div class="site-shell footer-inner">
      <div class="footer-brand">
        <AppIcon />
        <p>オープンソースの日本語入力</p>
      </div>

      <nav class="footer-navigation" aria-label="フッター">
        <div>
          <h2>製品</h2>
          <router-link to="/">iOS版</router-link>
          <router-link to="/macOS">macOS版</router-link>
          <router-link to="/Zenzai">Zenzai</router-link>
          <router-link to="/CustomTabs">カスタムタブ</router-link>
        </div>
        <div>
          <h2>サポート</h2>
          <router-link to="/QA">Q&amp;A</router-link>
          <router-link to="/Contact">お問い合わせ</router-link>
          <router-link to="/TermsOfService">利用規約</router-link>
          <router-link to="/PrivacyPolicy">プライバシーポリシー</router-link>
        </div>
        <div>
          <h2>開発</h2>
          <router-link to="/OpenSource">オープンソース</router-link>
          <a :href="iosRepository">GitHub（iOS）<span aria-hidden="true"> ↗</span></a>
          <a :href="desktopRepository">GitHub（macOS）<span aria-hidden="true"> ↗</span></a>
        </div>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import AppIcon from '../ui/AppIcon.vue'
import { desktopRepository, iosRepository } from '../../constants/navLinks'
</script>

<style scoped>
.site-footer {
  background: var(--site-paper);
  border-top: 1px solid var(--site-line);
  text-align: left;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 32px;
  padding-block: clamp(40px, 6vw, 72px);
}

.footer-brand p {
  margin: 14px 0 0;
  color: var(--site-muted);
  font-size: 0.875rem;
}

.footer-navigation {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.footer-navigation div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.footer-navigation h2 {
  margin: 0 0 5px;
  color: var(--site-ink);
  font-size: 0.875rem;
}

.footer-navigation a {
  color: var(--site-muted);
  font-size: 0.875rem;
  text-decoration: none;
  line-height: 1.6;
}

.footer-navigation a:hover {
  color: var(--site-accent);
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 760px) {
  .footer-inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .footer-navigation {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
