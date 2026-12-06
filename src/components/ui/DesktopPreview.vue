<template>
  <figure
    class="product-stage desktop-stage"
    aria-label="macOS版azooKeyの文章入力と変換候補のイメージ"
  >
    <div class="window" aria-hidden="true">
      <div class="window-bar">
        <span class="window-controls"><i></i><i></i><i></i></span>
        <span>メモ</span>
      </div>
      <div class="window-content">
        <strong>週末の予定</strong>
        <p>駅前で待ち合わせ。<br /><span>川沿いの道を歩く</span></p>
      </div>
      <div class="candidate-list">
        <ol>
          <li>川沿いの道を歩く</li>
          <li>川ぞいの道を歩く</li>
          <li>川沿いの道をあるく</li>
        </ol>
        <div class="candidate-engine">
          <img src="/static/assets/azooKeyLogo.png" alt="" />
          azooKey
        </div>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.desktop-stage {
  container-type: inline-size;
  border-color: #5a405e;
  background: radial-gradient(ellipse at 85% 85%, #af7b9b, transparent 60%),
    radial-gradient(ellipse at 15% 10%, #8d6083, transparent 64%), #452e49;
}

.desktop-stage::before {
  background: repeating-radial-gradient(
    ellipse at 77% 74%,
    transparent 0 35px,
    rgb(255 235 248 / 14%) 36px 37px,
    transparent 38px 64px
  );
}

.window {
  position: relative;
  width: 80%;
  border: 1px solid #fff5fc;
  border-radius: 0.86em;
  background: #fffafc;
  box-shadow: 0 1.45em 3em rgb(31 17 37 / 41%);
  color: #3c2e3c;
  font-size: clamp(11px, 3.2cqw, 20px);
  transform: translate(-1%, -7%) rotate(-5deg);
}

.window-bar {
  position: relative;
  padding: 0.6em 1em;
  border-bottom: 1px solid #e5dbe4;
  border-radius: 0.86em 0.86em 0 0;
  background: #f2e9f0;
  color: #6a5769;
  font-size: 0.64em;
  font-weight: 650;
  text-align: center;
}

.window-controls {
  position: absolute;
  top: 50%;
  left: 0.85em;
  display: flex;
  gap: 0.35em;
  transform: translateY(-50%);
}

.window-controls i {
  width: 0.63em;
  height: 0.63em;
  border-radius: 50%;
  background: #d4869b;
}

.window-controls i:nth-child(2) {
  background: #dca978;
}

.window-controls i:nth-child(3) {
  background: #8ab1a1;
}

.window-content {
  min-height: 11.5em;
  padding: 1.3em 1.7em;
}

.window-content strong {
  font-size: 1.12em;
}

.window-content p {
  margin: 0.75em 0 0;
  font-size: 0.85em;
  line-height: 1.9;
}

.window-content p span {
  padding: 0.14em 0.18em;
  border-bottom: 2px solid #9a527e;
  background: #f1dcf0;
}

.candidate-list {
  position: absolute;
  top: 59%;
  left: 39%;
  width: max-content;
  min-width: 12em;
  padding: 0.3em;
  border: 1px solid #efe4ee;
  border-radius: 0.65em;
  background: #fffafd;
  box-shadow: 0 0.55em 1.1em rgb(53 28 55 / 27%);
  font-size: 0.78em;
}

.candidate-list ol {
  list-style: none;
  counter-reset: candidate;
  margin: 0;
  padding: 0;
}

.candidate-list li {
  padding: 0.25em 0.7em;
  border-radius: 0.33em;
  counter-increment: candidate;
}

.candidate-list li::before {
  display: inline-block;
  margin-right: 0.7em;
  opacity: 0.75;
  content: counter(candidate);
}

.candidate-list li:first-child {
  background: #762949;
  color: white;
}

.candidate-engine {
  display: flex;
  align-items: center;
  gap: 0.4em;
  padding: 0.55em 0.45em 0.2em;
  border-top: 1px solid #eee3ec;
  color: #6a5769;
  font-size: 0.85em;
  font-weight: 700;
}

.candidate-engine img {
  width: 1.15em;
  height: 1.15em;
  border-radius: 0.25em;
}
</style>
