<template>
  <figure
    class="product-stage phone-stage"
    aria-label="azooKeyのフリック入力とカスタムキーのイメージ"
  >
    <div class="phone" aria-hidden="true">
      <div class="phone-screen">
        <div class="phone-camera"></div>
        <div class="phone-message">
          <small>下書き</small>
          <p>明日は晴れそう。<br />少し遠くまで<span class="phone-caret"></span></p>
        </div>
        <div class="keyboard">
          <div class="suggestions"><span>行こう</span><span>歩いて</span><span>お出かけ</span></div>
          <div class="keys">
            <span
              v-for="(key, index) in keys"
              :key="index"
              :class="[
                'key',
                { 'key-special': index % 5 === 0 || index % 5 === 4, 'key-accent': key === '✦' }
              ]"
            >
              {{ key }}
            </span>
          </div>
          <div class="phone-home"></div>
        </div>
      </div>
    </div>
    <div class="floating-keys" aria-hidden="true"><span>✦</span><span>☺</span><span>♪</span></div>
  </figure>
</template>

<script setup lang="ts">
const keys = [
  '☆123',
  'あ',
  'か',
  'さ',
  '⌫',
  'ABC',
  'た',
  'な',
  'は',
  '空白',
  'あいう',
  'ま',
  'や',
  'ら',
  '改行',
  '✦',
  '小ﾞﾟ',
  'わ',
  '､｡!?',
  '↵'
]
</script>

<style scoped>
.phone-stage {
  container-type: inline-size;
}

.phone {
  width: 15.25em;
  padding: 0.5em;
  border: 1px solid #695163;
  border-radius: 2.35em;
  background: #362a35;
  box-shadow:
    inset 0 0 0 2px #5b4659,
    0.8em 1.3em 2.3em rgb(66 29 58 / 31%),
    0 0.25em 0.35em rgb(42 23 40 / 24%);
  font-size: clamp(8.5px, 3cqw, 18px);
  transform: translateX(-8%) rotate(-10deg);
}

.phone-screen {
  position: relative;
  overflow: hidden;
  border-radius: 1.85em;
  background: #fffaf9;
}

.phone-camera {
  position: absolute;
  top: 0.54em;
  left: 50%;
  width: 3.35em;
  height: 0.76em;
  border-radius: 2em;
  background: #362a35;
  transform: translateX(-50%);
}

.phone-message {
  min-height: 10.6em;
  padding: 2.45em 1.12em 1em;
}

.phone-message small {
  display: block;
  padding-bottom: 0.7em;
  border-bottom: 1px solid #eee2e9;
  color: #796575;
  font-size: 0.63em;
  text-align: center;
}

.phone-message p {
  margin: 0.8em 0 0;
  color: #402f3c;
  font-size: 1em;
  font-weight: 750;
  letter-spacing: -0.05em;
  line-height: 1.6;
}

.phone-caret {
  display: inline-block;
  width: 0.1em;
  height: 1.03em;
  margin-left: 0.13em;
  background: #96345f;
  vertical-align: -0.12em;
}

.keyboard {
  padding: 0.33em 0.4em 0.38em;
  background: #e6d9e8;
}

.suggestions {
  display: flex;
  justify-content: space-around;
  gap: 0.22em;
  margin-bottom: 0.5em;
  color: #5a3c56;
  font-size: 0.61em;
  font-weight: 600;
}

.suggestions span {
  padding: 0.25em 0.6em;
}

.suggestions span:first-child {
  border-radius: 0.48em;
  background: #f8edf6;
  color: #722b51;
}

.keys {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.23em;
}

.key {
  display: grid;
  min-height: 2.4em;
  place-items: center;
  border-radius: 0.45em;
  background: #fffafa;
  box-shadow: 0 1px 0 #b69cb3;
  color: #422d42;
  font-size: 0.81em;
  font-weight: 650;
}

.key-special {
  min-height: 3.1em;
  background: #ceb9d0;
  color: #4e3850;
  font-size: 0.62em;
}

.key-accent {
  background: #782e55;
  color: white;
}

.phone-home {
  width: 4.2em;
  height: 0.17em;
  margin: 0.57em auto 0.06em;
  border-radius: 2em;
  background: #473243;
}

.floating-keys {
  position: absolute;
  display: flex;
  gap: 0.34em;
  right: 8%;
  bottom: 18%;
  padding: 0.38em;
  border: 1px solid rgb(255 255 255 / 80%);
  border-radius: 0.9em;
  background: #f5edf6;
  box-shadow: 0 0.65em 1.4em rgb(66 29 58 / 22%);
  color: #742d52;
  font-size: clamp(12px, 3.4cqw, 21px);
  font-weight: 700;
  transform: rotate(9deg);
}

.floating-keys span {
  display: grid;
  width: 2.1em;
  height: 2.1em;
  place-items: center;
  border-radius: 0.5em;
  background: #e8d7e9;
}

.floating-keys span:first-child {
  background: #782e55;
  color: white;
}
</style>
