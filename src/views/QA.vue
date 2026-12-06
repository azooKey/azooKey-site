<template>
  <div class="product-page">
    <main>
      <header class="qa-hero">
        <div class="site-shell qa-hero-inner">
          <div>
            <p class="product-label">azooKey サポート</p>
            <h1>よくある質問</h1>
          </div>
          <router-link to="/Contact" class="product-link qa-hero-contact">
            お問い合わせ <span aria-hidden="true">→</span>
          </router-link>
        </div>
      </header>

      <div class="site-shell qa-layout">
        <nav class="qa-index" aria-label="質問のカテゴリ">
          <p>カテゴリ</p>
          <ul>
            <li v-for="group in groups" :key="group.id">
              <router-link :to="{ hash: '#' + group.id }" custom v-slot="{ href, navigate }">
                <a
                  :href="href"
                  :aria-current="route.hash === '#' + group.id ? 'location' : undefined"
                  @click="navigate"
                >
                  {{ group.title }}
                </a>
              </router-link>
            </li>
          </ul>
        </nav>

        <div class="qa-content">
          <section
            v-for="group in groups"
            :id="group.id"
            :key="group.id"
            :aria-labelledby="group.id + '-title'"
            class="qa-group"
          >
            <h2 :id="group.id + '-title'">{{ group.title }}</h2>
            <div class="qa-list">
              <details
                v-for="question in group.questions"
                :key="question.question"
                :open="question.initiallyOpen"
              >
                <summary>
                  {{ question.question }}
                  <span class="qa-toggle" aria-hidden="true"></span>
                </summary>
                <div class="qa-answer">
                  <p v-html="question.answer"></p>
                </div>
              </details>
            </div>
          </section>

          <aside class="qa-contact" aria-labelledby="contact-title">
            <h2 id="contact-title">お探しの回答が見つからないときは</h2>
            <router-link to="/Contact" class="product-button">
              お問い合わせ <span aria-hidden="true">→</span>
            </router-link>
          </aside>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { useHead, useSeoMeta } from '@unhead/vue'
import { useRoute } from 'vue-router'
import AppFooter from '../components/layout/AppFooter.vue'

defineOptions({ name: 'QuestionAndAnswerPage' })

const route = useRoute()

const title = 'Q&A | azooKey - 自由自在なキーボードアプリ'
const description = 'azooKeyに関するQ&Aをまとめています。'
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

const groups = [
  {
    id: 'using',
    title: '使い方・機能',
    questions: [
      {
        question: 'azooKeyの利用にフルアクセスは必要ですか？',
        answer:
          '不要です。ただし、一部の機能でフルアクセスが必要になります。フルアクセスなしでもほとんど全ての機能を使えるため、積極的にフルアクセスを有効にする必要はありません。',
        initiallyOpen: true
      },
      {
        question: 'azooKeyの変換エンジンはなんですか？',
        answer:
          'azooKeyはSwiftで実装された<a href="https://github.com/azooKey/AzooKeyKanaKanjiConverter">独自開発の変換エンジン</a>を利用しています。Mozcは利用していませんが、アルゴリズムは強く参考にしています。'
      },
      {
        question: 'azooKeyにAndroid版はありますか？',
        answer:
          'ありません。キーボードアプリはプラットフォーム依存の実装が多く、開発者一人では難しいと考えています。ただし、Androidやその他のプラットフォームへの移植を主体的に進めてくださる方がいれば、実現する可能性があります。'
      }
    ]
  },
  {
    id: 'about',
    title: 'azooKeyについて',
    questions: [
      {
        question: 'azooKeyの読み方を教えてください',
        answer: '「あずーきー」です。「あずき」と読んでも大丈夫です！'
      },
      {
        question: 'azooKeyのSNSアカウントはありますか？',
        answer:
          '<a href="https://twitter.com/azooKey_dev">Twitter</a>と<a href="https://bsky.app/profile/azookey.bsky.social">Bluesky</a>でアップデート情報などを発信しています。'
      },
      {
        question: 'azooKeyはオープンソースソフトウェアですか？',
        answer:
          'その通りです。<a href="https://github.com/azooKey/azooKey">GitHub</a>でソースコードを公開し、オープンな開発を行っています。'
      },
      {
        question: 'azooKeyを作っているのは誰ですか？',
        answer:
          'azooKeyは<a href="https://github.com/ensan-hcl">Miwa Keita</a>が個人で開発しました。2020年から約4年に渡り継続的にメンテナンスを行っています。'
      }
    ]
  },
  {
    id: 'contribute',
    title: '開発・支援',
    questions: [
      {
        question: '作ったカスタムタブをサイトに掲載して欲しいです',
        answer:
          'ぜひ<a href="https://forms.gle/cj9sBac4XVaJDtzR9">ご連絡ください</a>。原則掲載いたします。'
      },
      {
        question: '技術的な部分について知りたいです',
        answer:
          '開発者のブログ(<a href="https://qiita.com/ensan_hcl">Qiita</a>, <a href="https://zenn.dev/en3_hcl">Zenn</a>)をお読みください。少し情報は古いですが、開発の流れについては<a href="https://qiita.com/ensan_hcl/items/0aefbe9c0dbbadd0ee4e">「Swiftで日本語入力できるキーボードアプリを作った - Qiita」</a>で詳しく書きました。Keyboard Extensionに関わる内容についてはそのほかにもさまざま発信しています。'
      },
      {
        question: 'azooKeyの開発に参加したいです',
        answer:
          '開発に参加してくださる方がいれば大変助かります。まずは<a href="https://github.com/azooKey/azooKey/blob/main/docs/CONTRIBUTING.md">GitHubのドキュメント</a>などをご覧ください。'
      },
      {
        question: 'azooKeyを支援したいです',
        answer:
          '一番の大きな支援は、azooKeyを宣伝していただくことです。また、余裕があれば<a href="https://github.com/sponsors/ensan-hcl">GitHub Sponsors</a>で寄付をいただけると、開発の励みになります。'
      }
    ]
  }
]
</script>

<style scoped>
.qa-hero {
  padding-block: clamp(38px, 6vw, 80px);
  border-bottom: 1px solid var(--site-line);
  background: linear-gradient(115deg, #f7efec, #f1e8f3);
}

.qa-hero-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
}

.qa-hero-contact {
  padding-block: 8px;
}

.qa-hero h1 {
  margin: 9px 0 0;
  font-size: clamp(2.35rem, 6vw, 4.5rem);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.06em;
}

.qa-layout {
  display: grid;
  grid-template-columns: minmax(155px, 0.23fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(28px, 5.5vw, 82px);
  padding-block: clamp(32px, 5.2vw, 74px) clamp(48px, 6vw, 88px);
}

.qa-index {
  position: sticky;
  top: calc(var(--site-header-height) + 25px);
}

.qa-index p {
  margin: 0 0 9px 12px;
  color: var(--site-muted);
  font-size: 0.8125rem;
  font-weight: 700;
}

.qa-index ul {
  display: grid;
  gap: 4px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.qa-index a {
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  color: var(--site-ink);
  font-size: 0.9375rem;
  font-weight: 650;
  text-decoration: none;
}

.qa-index a:hover,
.qa-index a[aria-current='location'] {
  background: var(--site-paper);
  color: var(--site-accent);
}

.qa-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(34px, 5.5vw, 65px);
}

.qa-group {
  scroll-margin-top: calc(var(--site-header-height) + 24px);
}

.qa-group h2 {
  margin: 0 0 14px;
  font-size: clamp(1.3rem, 2.4vw, 1.65rem);
  line-height: 1.4;
  letter-spacing: -0.035em;
}

.qa-list {
  border: 1px solid var(--site-line);
  border-radius: 16px;
  background: white;
}

.qa-list details + details {
  border-top: 1px solid var(--site-line);
}

.qa-list details:first-child summary {
  border-start-start-radius: 15px;
  border-start-end-radius: 15px;
}

.qa-list details:last-child:not([open]) summary {
  border-end-start-radius: 15px;
  border-end-end-radius: 15px;
}

.qa-list summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px clamp(14px, 3vw, 24px);
  list-style: none;
  font-weight: 750;
  line-height: 1.6;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.qa-list summary::-webkit-details-marker {
  display: none;
}

.qa-list summary:hover,
.qa-list details[open] > summary {
  color: var(--site-accent);
}

.qa-list summary:hover {
  background: var(--site-bg);
}

.qa-list summary:focus-visible {
  outline-offset: -4px;
}

.qa-toggle {
  display: grid;
  position: relative;
  flex: 0 0 27px;
  height: 27px;
  place-items: center;
  border-radius: 50%;
  background: var(--site-paper);
  color: var(--site-accent);
}

.qa-toggle::before,
.qa-toggle::after {
  grid-area: 1 / 1;
  width: 11px;
  height: 1.5px;
  border-radius: 2px;
  background: currentColor;
  content: '';
}

.qa-toggle::after {
  rotate: 90deg;
}

details[open] .qa-toggle::after {
  visibility: hidden;
}

.qa-answer {
  padding: 0 clamp(14px, 3vw, 24px) 20px;
  color: var(--site-muted);
  font-size: 0.9375rem;
  line-height: 1.85;
  overflow-wrap: anywhere;
}

.qa-answer p {
  max-width: 64em;
  margin: 0;
}

.qa-answer :deep(a) {
  color: var(--site-accent);
  font-weight: 650;
  text-underline-offset: 3px;
}

.qa-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  padding: clamp(19px, 3.5vw, 32px);
  border: 1px solid #e7dae3;
  border-radius: 16px;
  background: #f5ecf2;
}

.qa-contact h2 {
  margin: 0;
  font-size: clamp(1rem, 2vw, 1.25rem);
  overflow-wrap: anywhere;
}

@media (max-width: 680px) {
  .qa-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .qa-index {
    position: static;
  }

  .qa-index p {
    margin-left: 0;
  }

  .qa-index ul {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .qa-index a {
    padding: 6px 10px;
    border: 1px solid var(--site-line);
    border-radius: 100px;
    background: white;
    font-size: 0.8125rem;
  }
}
</style>
