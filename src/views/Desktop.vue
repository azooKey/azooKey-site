<template>
  <div class="product-page">
    <main>
      <section class="site-shell product-hero" aria-labelledby="desktop-title">
        <div>
          <p class="product-label">azooKey for macOS</p>
          <h1 id="desktop-title">文脈を読む、<span>日本語入力。</span></h1>
          <p class="product-lead">
            ニューラルかな漢字変換エンジン「Zenzai」を搭載。
            ライブ変換にも対応し、変換のたびに手を止めずに書き進められます。
          </p>
          <div class="product-actions">
            <a :href="installerUrl" class="product-button">
              <span aria-hidden="true">↓</span> Mac版をダウンロード
              <span class="file-extension">.pkg</span>
            </a>
            <router-link :to="{ hash: '#install' }" class="product-link">
              インストール手順 <span aria-hidden="true">↓</span>
            </router-link>
          </div>
        </div>

        <DesktopPreview />
      </section>

      <section
        class="site-shell product-section desktop-features"
        aria-labelledby="desktop-features-title"
      >
        <header class="product-section-header">
          <h2 id="desktop-features-title" class="product-heading">
            Macでの日本語入力をもっと快適に
          </h2>
        </header>

        <div class="desktop-feature-grid">
          <article>
            <h3>文脈に沿ったかな漢字変換</h3>
            <p>
              Zenzaiはニューラル言語モデルを使い、前後の言葉に合った変換候補を提示します。
              入力しながら変換するライブ変換にも対応しています。
            </p>
            <router-link to="/Zenzai" class="product-link">
              Zenzaiについて <span aria-hidden="true">→</span>
            </router-link>
          </article>
          <article>
            <h3>変換はMacの中で完結</h3>
            <p>
              かな漢字変換はオフラインで動作します。変換のために入力内容を外部へ送信することはありません。
            </p>
          </article>
          <article>
            <h3>オープンソースで開発</h3>
            <p>
              実装はGitHubで公開しています。ソースコードを読んだり、自分でビルドして使ったりできます。
            </p>
            <a :href="desktopRepository" class="product-link">
              GitHubでソースを見る <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <section id="install" class="site-shell product-guide" aria-labelledby="desktop-guide-title">
        <h2 id="desktop-guide-title" class="product-heading">Macではじめる</h2>
        <ol>
          <li>
            <h3>インストーラを実行する</h3>
            <p>ダウンロードした .pkg ファイルを開きます。</p>
          </li>
          <li>
            <h3>ログインし直す</h3>
            <p>インストールが終わったら、macOSからログアウトして再ログインします。</p>
          </li>
          <li>
            <h3>入力ソースを追加する</h3>
            <p>
              システム設定の「キーボード」から日本語の入力ソースにazooKeyを追加し、メニューバーで選びます。
            </p>
          </li>
        </ol>
        <div class="product-actions">
          <a :href="installerUrl" class="product-button"
            ><span aria-hidden="true">↓</span> Mac版をダウンロード</a
          >
          <a :href="releasesUrl" class="product-link"
            >リリース一覧 <span aria-hidden="true">↗</span></a
          >
          <a :href="installGuideUrl" class="product-link"
            >詳しいインストール方法 <span aria-hidden="true">↗</span></a
          >
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useHead, useSeoMeta } from '@unhead/vue'
import AppFooter from '../components/layout/AppFooter.vue'
import DesktopPreview from '../components/ui/DesktopPreview.vue'
import { desktopRepository } from '../constants/navLinks'

defineOptions({ name: 'DesktopLandingPage' })

const title = 'macOS版 | azooKey - 自由自在なキーボードアプリ'
const description =
  'azooKey for macOSは、ニューラルかな漢字変換エンジン「Zenzai」を搭載したオープンソースの日本語入力システムです。'
const image = 'https://azookey.com/static/og-image.png'
const releasesUrl = `${desktopRepository}/releases`
const installerUrl = `${releasesUrl}/latest/download/azooKey-release-signed.pkg`
const installGuideUrl = `${desktopRepository}#リリース版インストール`

useHead({ title, titleTemplate: '%s' })
useSeoMeta({
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  ogImage: image,
  twitterImage: image
})
</script>

<style scoped>
.file-extension {
  padding-left: 0.55em;
  border-left: 1px solid rgb(255 255 255 / 35%);
  font-size: 0.78em;
  font-weight: 500;
}

.desktop-features {
  border-top: 1px solid var(--site-line);
}

.desktop-feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.desktop-feature-grid article {
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid var(--site-line);
  border-radius: 18px;
  background: white;
}

.desktop-feature-grid h3 {
  margin: 0;
  font-size: clamp(1.05rem, 1.65vw, 1.25rem);
}

.desktop-feature-grid p {
  margin: 12px 0 0;
  color: var(--site-muted);
  font-size: 0.9375rem;
  line-height: 1.85;
}

.desktop-feature-grid a {
  margin-top: 16px;
}

@media (max-width: 700px) {
  .desktop-feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
