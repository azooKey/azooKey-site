<template>
  <div class="product-page">
    <main>
      <section class="site-shell product-hero" aria-labelledby="ios-title">
        <div>
          <p class="product-label">azooKey for iPhone &amp; iPad</p>
          <h1 id="ios-title">日本語入力を、<span>自分らしく。</span></h1>
          <p class="product-lead">
            文脈を読み取るかな漢字変換と、キー配列まで変えられるカスタマイズ。
            毎日使うキーボードを、自分の手になじむかたちに。
          </p>
          <div class="product-actions">
            <AppStoreLink />
            <router-link :to="{ hash: '#features' }" class="product-link">
              機能を見る <span aria-hidden="true">↓</span>
            </router-link>
          </div>
          <p class="product-note">iOS・iPadOS 17.6以降に対応</p>
        </div>

        <KeyboardPreview />
      </section>

      <ul class="site-shell product-facts">
        <li><strong>高精度な変換</strong><span>Zenzaiを搭載</span></li>
        <li><strong>オンデバイス</strong><span>入力内容は端末内に</span></li>
        <li><strong>無料</strong><span>オープンソース</span></li>
      </ul>

      <section id="features" class="site-shell product-section" aria-labelledby="features-title">
        <header class="product-section-header">
          <h2 id="features-title" class="product-heading">文章も、キー配列も、自分らしく。</h2>
        </header>

        <article class="conversion-panel">
          <div class="conversion-copy">
            <h3>文脈を読み取る「Zenzai」</h3>
            <p>
              設定で「Zenzai」を有効にすると、文脈に合ったかな漢字変換の候補が表示されます。
              入力したそばから変換するライブ変換と組み合わせれば、長い文章もスムーズに書けます。
            </p>
            <router-link to="/Zenzai" class="product-link">
              Zenzaiについて <span aria-hidden="true">→</span>
            </router-link>
          </div>
          <div class="conversion-example">
            <span class="example-reading">きょうはいしゃにいく</span>
            <span class="example-result">今日は歯医者に行く。</span>
          </div>
        </article>

        <div class="customization-grid">
          <article v-for="feature in customization" :key="feature.title" class="customization-card">
            <div class="customization-image" :class="feature.theme">
              <img :src="feature.image" :alt="feature.alt" loading="lazy" decoding="async" />
            </div>
            <div class="customization-copy">
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
              <router-link v-if="feature.to" :to="feature.to" class="product-link">
                配列の作り方と作例 <span aria-hidden="true">→</span>
              </router-link>
            </div>
          </article>
        </div>
      </section>

      <section class="ios-details" aria-labelledby="details-title">
        <div class="site-shell product-section">
          <h2 id="details-title" class="product-heading">毎日の入力を快適に</h2>
          <div class="details-grid">
            <article v-for="feature in dailyFeatures" :key="feature.title">
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </article>
          </div>
          <p class="privacy-note">
            入力内容や個人情報は収集しません。
            <router-link to="/PrivacyPolicy" class="product-link">プライバシーポリシー</router-link>
          </p>
        </div>
      </section>

      <section class="site-shell product-guide" aria-labelledby="ios-guide-title">
        <h2 id="ios-guide-title" class="product-heading">iPhone・iPadではじめる</h2>
        <ol>
          <li>
            <h3>ダウンロードする</h3>
            <p>App StoreでazooKeyを入手します。</p>
          </li>
          <li>
            <h3>キーボードを有効にする</h3>
            <p>アプリを開き、画面の案内に沿って設定します。</p>
          </li>
          <li>
            <h3>azooKeyに切り替える</h3>
            <p>キーボードの地球儀マークを長押しして、azooKeyを選びます。</p>
          </li>
        </ol>
        <div class="product-actions">
          <AppStoreLink />
          <router-link to="/QA" class="product-link"
            >よくある質問 <span aria-hidden="true">→</span></router-link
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
import AppStoreLink from '../components/ui/AppStoreLink.vue'
import KeyboardPreview from '../components/ui/KeyboardPreview.vue'

defineOptions({ name: 'IosLandingPage' })

const title = 'azooKey - 自由自在なキーボードアプリ'
const description =
  'azooKeyはiPhone・iPad向けの日本語キーボードです。Zenzaiによるオンデバイスのかな漢字変換、ライブ変換、カスタムキーや着せ替えに対応しています。'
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

const customization = [
  {
    title: 'カスタムキー',
    description: 'お気に入りの絵文字やよく使う記号を、いつものキーボードに登録できます。',
    image: '/static/assets/custom_key_sample.jpeg',
    alt: '「笑」や絵文字を追加したフリック配列',
    theme: 'keys-theme'
  },
  {
    title: 'カスタムタブ',
    description: 'キーの位置や入力内容を自由に決めて、自分だけのキーボードを追加できます。',
    image: '/static/assets/sample_custom_tab.jpeg',
    alt: '言語の切り替えや顔文字を配置したカスタムタブ',
    theme: 'tabs-theme',
    to: '/CustomTabs'
  },
  {
    title: '着せ替え',
    description: '好きな写真を背景にしたり、キーの色を変えたりして、見た目も好みに合わせられます。',
    image: '/static/assets/sample_custom_theme.jpeg',
    alt: '青と紫の背景を設定したフリックキーボード',
    theme: 'appearance-theme'
  }
]

const dailyFeatures = [
  {
    title: 'ユーザ辞書と辞書の拡張',
    description:
      '固有名詞や略語、日付などを登録できます。端末のユーザ辞書と連携でき、専門用語の辞書も追加できます。'
  },
  {
    title: '英語入力と文字変換',
    description:
      '日本語キーボードのまま英単語を入力できます。絵文字、顔文字、上付き・下付き文字、半角カナへの変換にも対応します。'
  },
  {
    title: 'カーソル操作',
    description:
      'フリックやスワイプでカーソルを移動できます。削除キーをフリックすると文頭までまとめて削除できます。'
  },
  {
    title: '片手モード',
    description:
      '縦持ち・横持ちや、ローマ字・フリックの配列ごとに片手モードを設定できます。キーボードの高さも調整できます。'
  },
  {
    title: '候補の拡大表示',
    description: '変換候補を拡大して確認できます。長い候補も読みやすい表示で選べます。'
  },
  {
    title: 'ランチャーとフルアクセス',
    description:
      '定型文をランチャーから呼び出せます。フルアクセスをオンにすると、クリップボードの履歴や振動フィードバックも使えます。'
  }
]
</script>

<style scoped>
.conversion-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(20px, 4vw, 52px);
  padding: clamp(24px, 4.5vw, 54px);
  border-radius: 23px;
  background: #382438;
  color: #fff8fe;
}

.conversion-copy h3 {
  margin: 0;
  font-size: clamp(1.25rem, 2.55vw, 2rem);
  letter-spacing: -0.045em;
  line-height: 1.35;
}

.conversion-copy p {
  margin: 12px 0 0;
  color: #eee0ec;
  line-height: 1.8;
}

.conversion-copy .product-link {
  margin-top: 14px;
  color: #f5e3ef;
}

.conversion-copy .product-link:focus-visible {
  outline-color: #f5e3ef;
}

.conversion-example {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: clamp(16px, 2vw, 27px);
  border: 1px solid #6b4f6a;
  border-radius: 14px;
  background: #4b324b;
}

.example-reading {
  color: #ead9e7;
  font-size: 0.875rem;
  letter-spacing: 0.07em;
}

.example-result {
  padding: 0.22em 0.4em;
  border-radius: 6px;
  background: #f5e3ef;
  color: #53213c;
  font-size: clamp(1.1rem, 2.8vw, 2.1rem);
  font-weight: 750;
  letter-spacing: -0.055em;
}

.customization-grid,
.details-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.customization-grid {
  margin-top: 20px;
}

.customization-card {
  overflow: hidden;
  border: 1px solid var(--site-line);
  border-radius: 19px;
  background: white;
}

.customization-image {
  display: grid;
  place-items: center;
  aspect-ratio: 1.55;
  padding: 8%;
}

.customization-image img {
  display: block;
  max-width: 100%;
  width: auto;
  height: auto;
  max-height: clamp(100px, 13.4vw, 176px);
  border-radius: 9px;
  box-shadow: 0 7px 20px rgb(43 32 49 / 16%);
}

.keys-theme {
  background: #f3e5ec;
}

.tabs-theme {
  background: #ede7f5;
}

.appearance-theme {
  background: #e8edf8;
}

.customization-copy {
  padding: 20px clamp(16px, 2vw, 26px) 24px;
}

.customization-copy h3,
.details-grid h3 {
  margin: 0;
  font-size: 1.125rem;
}

.customization-copy p,
.details-grid p {
  color: var(--site-muted);
  margin: 7px 0 0;
  font-size: 0.9375rem;
  line-height: 1.8;
}

.customization-copy .product-link {
  margin-top: 12px;
}

.ios-details {
  margin-bottom: clamp(46px, 7vw, 96px);
  border-block: 1px solid var(--site-line);
  background: var(--site-paper);
}

.details-grid {
  gap: 24px 28px;
  margin-top: clamp(24px, 4vw, 38px);
}

.details-grid article {
  border-top: 1px solid #daced5;
  padding-top: 15px;
}

.privacy-note {
  margin: 26px 0 0;
  color: var(--site-muted);
  font-size: 0.9375rem;
}

@media (max-width: 760px) {
  .conversion-panel {
    grid-template-columns: 1fr;
  }

  .details-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .customization-grid {
    grid-template-columns: 1fr;
  }

  .customization-image {
    aspect-ratio: 2.15;
  }

  .customization-image img {
    max-height: min(31vw, 150px);
  }
}

@media (max-width: 430px) {
  .details-grid {
    grid-template-columns: 1fr;
  }
}
</style>
