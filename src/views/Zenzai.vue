<template>
  <div class="product-page">
    <main>
      <section class="site-shell product-hero" aria-labelledby="zenzai-title">
        <div>
          <p class="product-label">新世代のニューラルかな漢字変換システム</p>
          <h1 id="zenzai-title">Zenzai</h1>
          <p class="product-lead">
            同じ読みでも、文脈が変わればふさわしい漢字も変わります。
            Zenzaiは言語モデルを使って、書いている文章に合う変換候補を見つけます。
          </p>
          <div class="product-actions">
            <router-link :to="{ hash: '#try' }" class="product-button">
              azooKeyで使う <span aria-hidden="true">↓</span>
            </router-link>
            <router-link :to="{ hash: '#how' }" class="product-link">
              技術解説 <span aria-hidden="true">↓</span>
            </router-link>
          </div>
        </div>

        <div class="zenzai-stage">
          <figure class="conversion-demo">
            <figcaption>文脈による変換の例</figcaption>
            <fieldset class="demo-options">
              <legend>文脈を選ぶ</legend>
              <label v-for="(example, index) in examples" :key="example.label">
                <input v-model="selectedExample" type="radio" name="context" :value="index" />
                <span>{{ example.label }}</span>
              </label>
            </fieldset>
            <dl class="demo-preview" aria-live="polite">
              <div>
                <dt>直前の文</dt>
                <dd>{{ activeExample.context }}</dd>
              </div>
              <div>
                <dt>入力</dt>
                <dd>はしをつかう</dd>
              </div>
              <div class="demo-result">
                <dt>変換例</dt>
                <dd>
                  <mark>{{ activeExample.kanji }}</mark
                  >を使う。
                </dd>
              </div>
            </dl>
          </figure>
        </div>
      </section>

      <ZenzaiTechnology />

      <section id="try" class="site-shell product-guide" aria-labelledby="try-title">
        <h2 id="try-title" class="product-heading">azooKeyで使う</h2>
        <div class="zenzai-grid platform-guide">
          <article>
            <h3>iPhone・iPad</h3>
            <p>azooKeyアプリの設定でZenzaiを有効にします。</p>
            <router-link to="/" class="product-link">
              iOS版を見る <span aria-hidden="true">→</span>
            </router-link>
          </article>
          <article>
            <h3>Mac</h3>
            <p>macOS版をインストールし、入力ソースにazooKeyを追加します。</p>
            <router-link :to="{ path: '/macOS', hash: '#install' }" class="product-link">
              macOS版のインストール手順 <span aria-hidden="true">→</span>
            </router-link>
          </article>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useHead, useSeoMeta } from '@unhead/vue'
import { computed, ref } from 'vue'
import AppFooter from '../components/layout/AppFooter.vue'
import ZenzaiTechnology from '../components/ZenzaiTechnology.vue'

defineOptions({ name: 'ZenzaiLandingPage' })

const title = 'Zenzai | azooKey'
const description =
  'Zenzaiは、文脈に合う変換候補を選ぶazooKeyのニューラルかな漢字変換エンジンです。'
const image = 'https://azookey.com/static/og-image.png'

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

const examples = [
  { label: '川を渡る場面', context: '向こう岸へ行きたい。', kanji: '橋' },
  { label: '食事の場面', context: 'お弁当を食べよう。', kanji: '箸' }
]

const selectedExample = ref(0)
const activeExample = computed(() => examples[selectedExample.value])
</script>

<style scoped>
.zenzai-stage {
  padding: clamp(16px, 4vw, 48px);
  border: 1px solid #e9dce6;
  border-radius: 26px;
  background: radial-gradient(ellipse at 15% 15%, #f6e7e8, transparent 65%),
    linear-gradient(145deg, #eee4f4, #d9c1da);
}

.conversion-demo {
  margin: 0;
  padding: clamp(18px, 3vw, 32px);
  border: 1px solid #efe4ec;
  border-radius: 18px;
  background: var(--site-bg);
  box-shadow: 0 12px 32px rgb(66 29 58 / 13%);
}

.conversion-demo figcaption {
  margin-bottom: 16px;
  font-size: clamp(1.1rem, 2.25vw, 1.4rem);
  font-weight: 750;
}

.demo-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.demo-options legend,
.demo-preview dt {
  color: var(--site-muted);
  font-size: 0.875rem;
  font-weight: 650;
}

.demo-options legend {
  margin-bottom: 7px;
}

.demo-options label {
  position: relative;
  cursor: pointer;
}

.demo-options input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.demo-options span {
  display: block;
  padding: 6px 12px;
  border: 1px solid var(--site-line);
  border-radius: 100px;
  background: var(--site-paper);
  color: var(--site-ink);
  font-size: 0.875rem;
  font-weight: 650;
}

.demo-options input:checked + span {
  border-color: var(--site-accent);
  background: var(--site-accent);
  color: white;
}

.demo-options input:focus-visible + span {
  outline: 2px solid var(--site-accent);
  outline-offset: 3px;
}

.demo-preview {
  display: grid;
  gap: 11px;
  margin: 19px 0 0;
}

.demo-preview div {
  display: grid;
  grid-template-columns: 4em minmax(0, 1fr);
  align-items: baseline;
  gap: 5px;
}

.demo-preview dd {
  margin: 0;
}

.demo-preview .demo-result {
  padding-top: 12px;
  border-top: 1px solid var(--site-line);
  font-size: 1.2rem;
  font-weight: 750;
}

.demo-result mark {
  padding: 0.02em 0.19em 0.08em;
  border-radius: 5px;
  background: #f1e0ec;
  color: var(--site-accent);
}

.zenzai-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 4vw, 44px);
}

.zenzai-grid h3 {
  margin: 0;
  font-size: clamp(1.1rem, 2vw, 1.45rem);
}

.zenzai-grid p {
  margin: 8px 0 12px;
  color: var(--site-muted);
  line-height: 1.85;
}

.platform-guide {
  margin-top: 24px;
}

@media (max-width: 640px) {
  .zenzai-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .zenzai-stage {
    border-radius: 20px;
  }
}
</style>
