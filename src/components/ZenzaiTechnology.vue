<template>
  <section id="how" class="site-shell product-section technology" aria-labelledby="how-title">
    <header class="product-section-header">
      <h2 id="how-title" class="product-heading">Zenzaiの技術解説</h2>
      <p class="product-lead">
        かな漢字変換に特化した言語モデルと、辞書を使った高速な変換を組み合わせています。
      </p>
    </header>

    <article class="model-description">
      <h3>読みと文脈から文章を生成する</h3>
      <p>
        変換モデル「zenz」シリーズは、日本語の文章をかなの読みから復元するように学習したGPT-2系の言語モデルです。
        入力された読みと、その直前に書かれた内容（左文脈）を条件にして、漢字かな交じりの出力をトークン単位で生成します。
        zenz-v3.2では、入力位置より後ろの文章（右文脈）も条件にできます。
        <a :href="zenzaiRepository + '/blob/main/Docs/zenzai.md'">モデルの技術資料</a>
      </p>
      <p>
        論文で使われたzenz-v2.5の学習データは、日本語Wikipediaなどの文章から読みを推定して作った約1億9,000万組の例で構成されています。
        <a href="https://huggingface.co/datasets/Miwa-Keita/zenz-v2.5-dataset">学習データを見る</a>
      </p>
    </article>

    <article class="decoding-description">
      <h3>辞書が下書きし、モデルが確かめる</h3>
      <p>
        毎回すべてのトークンを一から生成すると、入力のたびに計算がかかります。
        Zenzaiは、辞書に基づく統計的かな漢字変換を下書き役にした「投機的デコーディング」で、
        言語モデルを呼び出す回数を抑えます。
      </p>
      <ol class="decoding-steps">
        <li>
          <h4>辞書から変換案を作る</h4>
          <p>統計的かな漢字変換が、入力全体の候補をひとつ作ります。</p>
        </li>
        <li>
          <h4>言語モデルでまとめて検証する</h4>
          <p>
            下書きの各トークンを、その位置でモデルが最も確からしいと判断したトークンとまとめて照合します。
          </p>
        </li>
        <li>
          <h4>修正案を反映する</h4>
          <p>
            修正が必要なら、その情報を条件に辞書側で候補を作り直します。修正がなければ候補を採用します。
          </p>
        </li>
      </ol>
      <p>
        修正後も辞書の読みと照合できるため、元の読みから外れた生成を抑えられます。
        推論回数の上限を変えると、応答速度と変換精度のバランスを調整できます。
      </p>
      <div class="source-links">
        <a :href="paperUrl + '#page=2'" class="product-link"
          >論文の提案手法 <span aria-hidden="true">↗</span></a
        >
        <a href="https://zenn.dev/azookey/articles/ea15bacf81521e" class="product-link">
          開発記事（Zenn） <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>

    <article class="evaluation">
      <div>
        <h3>論文での精度・速度の評価</h3>
        <p>
          NLP2025の論文では、Zenzaiの変換精度を<strong>AJIMEE-Bench（味見ベンチ）</strong>で評価しました。
          日本語Wikipediaの実際の誤変換をもとにした全200問のベンチマークです。
          左文脈を与える課題と与えない課題が各100問あり、許容される表記を人手で列挙しています。
        </p>
        <p>
          正解率は第1候補が許容される正解と一致した割合、文字誤り率は正解に合わせるのに必要な文字編集数を正解の文字数で割った値です。
        </p>
        <p>
          M2 Pro搭載のMac miniでは、投機的デコーディングにより入力1文字あたりの平均時間が
          mediumで26.4 msから6.9 ms、smallで9.8 msから6.0 msに短縮しました。
          推論回数に上限を設けない条件での比較です。xsmallでは3.5 msから6.1 msに延びました。
        </p>
        <div class="source-links">
          <a href="https://github.com/azooKey/AJIMEE-Bench" class="product-link">
            AJIMEE-Benchのデータ <span aria-hidden="true">↗</span>
          </a>
          <a :href="paperUrl + '#page=3'" class="product-link">
            論文の評価条件と結果 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <table>
        <caption>
          AJIMEE-Benchでの変換精度（論文 表1より）
        </caption>
        <thead>
          <tr>
            <th scope="col">方式</th>
            <th scope="col">正解率 ↑</th>
            <th scope="col">文字誤り率 ↓</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="result in evaluationRows" :key="result.model">
            <th scope="row">{{ result.model }}</th>
            <td>{{ result.accuracy }}%</td>
            <td>{{ result.characterErrorRate }}%</td>
          </tr>
        </tbody>
      </table>
    </article>

    <div class="development-grid">
      <article>
        <h3>端末内で動くオープンソース実装</h3>
        <p>
          azooKeyのZenzaiによる変換は端末内で完結し、入力内容の送信やネット接続を必要としません。
          Swiftの変換ライブラリに組み込まれており、ソースコードを公開しています。
        </p>
        <a :href="zenzaiRepository" class="product-link">
          GitHubで実装を見る <span aria-hidden="true">↗</span>
        </a>
      </article>
      <article>
        <h3>履歴学習への拡張</h3>
        <p>
          macOS向けベータ版で公開した「nagamochi-v1」は、過去の確定や訂正も変換の条件にするRWKV-7ベースのモデルです。
          入力履歴をモデルの状態に取り込み、関連する訂正が見つかると当時の状態を取り出して、今回の変換に生かします。
        </p>
        <a href="https://zenn.dev/azookey/articles/1f566c7167b6e4" class="product-link">
          nagamochi-v1の開発記事 <span aria-hidden="true">↗</span>
        </a>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { zenzaiRepository } from '../constants/navLinks'

const paperUrl = 'https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/P1-19.pdf'

// 三輪・高橋「ニューラルかな漢字変換システム Zenzai」（NLP2025）、表1より。
const evaluationRows = [
  { model: 'ドラフトモデル', accuracy: '44.5', characterErrorRate: '7.6' },
  { model: 'Zenzai xsmall', accuracy: '66.5', characterErrorRate: '4.6' },
  { model: 'Zenzai small', accuracy: '80.0', characterErrorRate: '2.6' },
  { model: 'Zenzai medium', accuracy: '86.5', characterErrorRate: '1.7' }
]
</script>

<style scoped>
.technology {
  border-top: 1px solid var(--site-line);
}

.technology h3 {
  margin: 0;
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  line-height: 1.4;
}

.technology article > p,
.evaluation p {
  max-width: 62em;
  margin: 12px 0 0;
  color: var(--site-muted);
  line-height: 1.85;
}

.model-description p a {
  color: var(--site-accent);
  font-weight: 700;
  text-underline-offset: 3px;
}

.decoding-description,
.evaluation,
.development-grid {
  margin-top: clamp(28px, 4.2vw, 52px);
}

.decoding-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  list-style: none;
  margin: 18px 0;
  padding: 0;
  counter-reset: decoding-step;
}

.decoding-steps li {
  counter-increment: decoding-step;
  padding: clamp(16px, 2.3vw, 24px);
  border: 1px solid var(--site-line);
  border-radius: 16px;
  background: var(--site-paper);
}

.decoding-steps li::before {
  display: grid;
  width: 28px;
  height: 28px;
  margin-bottom: 9px;
  place-items: center;
  border-radius: 50%;
  background: var(--site-bg);
  color: var(--site-accent);
  font-size: 0.875rem;
  font-weight: 750;
  content: counter(decoding-step);
}

.decoding-steps h4,
.decoding-steps p {
  margin: 0;
}

.decoding-steps p {
  margin-top: 5px;
  color: var(--site-muted);
  font-size: 0.9375rem;
}

.source-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.technology .product-link {
  margin-top: 12px;
}

.evaluation,
.development-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 4vw, 42px);
}

.evaluation {
  align-items: start;
  padding: clamp(16px, 3.75vw, 44px);
  border: 1px solid var(--site-line);
  border-radius: 20px;
  background: white;
}

.evaluation table {
  width: 100%;
  border-collapse: collapse;
  font-size: clamp(0.8125rem, 1.4vw, 0.9375rem);
  font-variant-numeric: tabular-nums;
}

.evaluation caption {
  padding: 0 0 9px;
  color: var(--site-muted);
  font-weight: 650;
  text-align: left;
}

.evaluation th,
.evaluation td {
  padding: 9px clamp(4px, 1vw, 12px);
  border-bottom: 1px solid var(--site-line);
  text-align: left;
}

.evaluation th:not(:first-child),
.evaluation td {
  text-align: right;
  white-space: nowrap;
}

.evaluation thead th {
  background: var(--site-paper);
}

@media (max-width: 800px) {
  .evaluation,
  .development-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .decoding-steps {
    grid-template-columns: 1fr;
  }
}
</style>
