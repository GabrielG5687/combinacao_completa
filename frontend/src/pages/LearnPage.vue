<template>
  <div class="learn">
    <h1 class="learn__title">Aprender</h1>
    <p class="learn__subtitle">Entenda a lógica por trás da técnica Stars and Bars.</p>

    <div class="learn__section">
      <h2 class="learn__section-title">O que são Bolas e Traços?</h2>
      <div class="learn__card">
        <p>
          A técnica <strong>Stars and Bars</strong> (Bolas e Traços) é um método da
          combinatória para resolver problemas de distribuição de objetos idênticos
          em grupos distintos.
        </p>
        <div class="learn__example">
          <span class="learn__star">★</span><span class="learn__star">★</span><span class="learn__star">★</span>
          <span class="learn__bar">│</span>
          <span class="learn__star">★</span><span class="learn__star">★</span>
          <span class="learn__bar">│</span>
          <span class="learn__star">★</span><span class="learn__star">★</span><span class="learn__star">★</span>
        </div>
        <p class="learn__caption">3 bolas na caixa 1, 2 na caixa 2, 3 na caixa 3 → [3, 2, 3]</p>
      </div>
    </div>

    <div class="learn__section">
      <h2 class="learn__section-title">Por que usamos combinação?</h2>
      <div class="learn__card">
        <p>
          Quando temos <strong>n</strong> bolas e <strong>r</strong> caixas, precisamos
          de <strong>r - 1</strong> traços para separar as caixas.
        </p>
        <p>
          No total, temos <strong>n + r - 1</strong> posições. Precisamos escolher
          onde colocar os <strong>r - 1</strong> traços (ou as n bolas).
        </p>
        <div class="learn__formula">
          C(n + r - 1, r - 1) = C(n + r - 1, n)
        </div>
      </div>
    </div>

    <div class="learn__section">
      <h2 class="learn__section-title">Por que é combinação com repetição?</h2>
      <div class="learn__card">
        <p>
          As <strong>bolas são idênticas</strong> entre si (não importa qual bola vai
          para qual caixa, apenas a quantidade).
        </p>
        <p>
          As <strong>caixas são distintas</strong> (importa qual caixa recebe quantas bolas).
        </p>
        <p>
          Isso caracteriza uma <strong>combinação com repetição</strong>:
          escolhemos r caixas (com repetição permitida) para colocar n bolas.
        </p>
      </div>
    </div>

    <div class="learn__section">
      <h2 class="learn__section-title">Como a fórmula surge?</h2>
      <div class="learn__card">
        <p>Passo a passo da derivação da fórmula:</p>
        <ol class="learn__list">
          <li>Temos <strong>n</strong> bolas (★) para distribuir</li>
          <li>Temos <strong>r</strong> caixas, que requerem <strong>r - 1</strong> traços (│)</li>
          <li>Total de símbolos: <strong>n + (r - 1) = n + r - 1</strong></li>
          <li>Escolhemos a posição dos <strong>r - 1</strong> traços entre os <strong>n + r - 1</strong> totais</li>
          <li>Isso é equivalente a escolher r caixas com repetição de n elementos</li>
        </ol>
        <div class="learn__formula">
          CR(n, r) = C(n + r - 1, r) = (n + r - 1)! / (n! · (r - 1)!)
        </div>
      </div>
    </div>

    <div class="learn__section">
      <h2 class="learn__section-title">Exemplo Prático</h2>
      <div class="learn__card">
        <p><strong>"Quantas formas existem de distribuir 8 balas entre 3 crianças?"</strong></p>
        <ul class="learn__list">
          <li>Bolas (n) = 8 balas idênticas</li>
          <li>Caixas (r) = 3 crianças distintas</li>
          <li>C(8 + 3 - 1, 3) = C(10, 3) = <strong>45</strong></li>
        </ul>
        <p>Existem 45 formas diferentes de distribuir as balas!</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.learn {
  max-width: 700px;
  margin: 0 auto;
}

.learn__title {
  font-size: 32px;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #45B7D1, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.learn__subtitle {
  color: #888;
  margin: 0 0 40px;
}

.learn__section {
  margin-bottom: 32px;
}

.learn__section-title {
  font-size: 22px;
  color: #4ECDC4;
  margin: 0 0 16px;
}

.learn__card {
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.12);
  border-radius: 16px;
  padding: 24px;
  line-height: 1.8;
}

.learn__card p {
  margin: 0 0 12px;
  color: #ccc;
  font-size: 15px;
}

.learn__card p:last-child {
  margin-bottom: 0;
}

.learn__example {
  text-align: center;
  font-size: 32px;
  padding: 20px;
  margin: 16px 0;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  letter-spacing: 4px;
}

.learn__star {
  color: #FFD700;
  text-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
}

.learn__bar {
  color: #4ECDC4;
  font-weight: bold;
  margin: 0 8px;
}

.learn__caption {
  text-align: center;
  font-size: 13px !important;
  color: #888 !important;
}

.learn__list {
  margin: 12px 0;
  padding-left: 20px;
  color: #ccc;
  font-size: 15px;
  line-height: 2;
}

.learn__list li {
  margin-bottom: 4px;
}

.learn__formula {
  font-family: 'Courier New', monospace;
  font-size: 18px;
  text-align: center;
  color: #FFD700;
  padding: 16px;
  background: rgba(255, 215, 0, 0.06);
  border-radius: 12px;
  margin: 16px 0;
}
</style>
