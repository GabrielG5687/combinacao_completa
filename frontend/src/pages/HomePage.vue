<template>
  <div class="home">
    <section class="home__hero">
      <div class="home__hero-content">
        <div class="home__logo">
          <span class="home__star">★</span>
          <span class="home__ampersand">&</span>
          <span class="home__bar">│</span>
        </div>
        <h1 class="home__title">Bola & Traço</h1>
        <p class="home__subtitle">
          Visualize, resolva e aprenda combinação com repetição usando a técnica de
          <strong>Stars and Bars</strong>
        </p>
        <div class="home__actions">
          <router-link to="/solve" class="home__btn home__btn--primary">
            Resolver Agora
          </router-link>
          <router-link to="/learn" class="home__btn home__btn--secondary">
            Aprender
          </router-link>
        </div>
      </div>
    </section>

    <section class="home__features">
      <div class="home__feature">
        <div class="home__feature-icon">🧮</div>
        <h3>Resolver</h3>
        <p>Calcule combinações com repetição instantaneamente com fórmula detalhada.</p>
      </div>
      <div class="home__feature">
        <div class="home__feature-icon">👁️</div>
        <h3>Visualizar</h3>
        <p>Veja a representação visual de bolas e traços com animações suaves.</p>
      </div>
      <div class="home__feature">
        <div class="home__feature-icon">📋</div>
        <h3>Enumerar</h3>
        <p>Gere todas as distribuições possíveis entre caixas.</p>
      </div>
      <div class="home__feature">
        <div class="home__feature-icon">📖</div>
        <h3>Aprender</h3>
        <p>Entenda a lógica matemática passo a passo de forma didática.</p>
      </div>
    </section>

    <section class="home__example">
      <h2>Exemplo Rápido</h2>
      <p>Quantas formas existem de distribuir 8 bolas idênticas em 3 caixas distintas?</p>
      <div class="home__example-formula">
        C(8 + 3 - 1, 3) = C(10, 3) = <strong>45</strong>
      </div>
      <div class="home__example-visual">
        <span class="home__example-char">★</span><span class="home__example-char">★</span><span class="home__example-char">★</span>
        <span class="home__example-bar">│</span>
        <span class="home__example-char">★</span><span class="home__example-char">★</span>
        <span class="home__example-bar">│</span>
        <span class="home__example-char">★</span><span class="home__example-char">★</span><span class="home__example-char">★</span>
      </div>
      <p class="home__example-vector">[3, 2, 3]</p>
      <router-link to="/solve" class="home__btn home__btn--primary">
        Experimente Agora
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 1000px;
  margin: 0 auto;
}

.home__hero {
  text-align: center;
  padding: 60px 20px 40px;
}

.home__hero-content {
  max-width: 600px;
  margin: 0 auto;
}

.home__logo {
  font-size: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.home__star {
  color: #FFD700;
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
  animation: float 3s ease-in-out infinite;
}

.home__ampersand {
  color: #4ECDC4;
  font-size: 36px;
  font-weight: 300;
}

.home__bar {
  color: #4ECDC4;
  font-weight: bold;
  text-shadow: 0 0 20px rgba(78, 205, 196, 0.5);
  animation: float 3s ease-in-out infinite 0.5s;
}

.home__title {
  font-size: 48px;
  font-weight: 800;
  margin: 0 0 16px;
  background: linear-gradient(135deg, #FFD700, #FFA500, #4ECDC4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.home__subtitle {
  font-size: 18px;
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 32px;
}

.home__actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.home__btn {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}

.home__btn:hover {
  transform: translateY(-2px);
}

.home__btn--primary {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: #1a1a2e;
  box-shadow: 0 4px 16px rgba(255, 215, 0, 0.3);
}

.home__btn--secondary {
  background: rgba(78, 205, 196, 0.15);
  color: #4ECDC4;
  border: 1px solid rgba(78, 205, 196, 0.3);
}

.home__features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 40px 20px;
}

.home__feature {
  background: #1a1a2e;
  border: 1px solid rgba(78, 205, 196, 0.1);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
}

.home__feature:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(78, 205, 196, 0.1);
}

.home__feature-icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.home__feature h3 {
  margin: 0 0 8px;
  color: #4ECDC4;
}

.home__feature p {
  margin: 0;
  color: #888;
  font-size: 14px;
  line-height: 1.5;
}

.home__example {
  text-align: center;
  padding: 40px 20px 60px;
  background: #1a1a2e;
  border-radius: 24px;
  margin: 20px;
}

.home__example h2 {
  font-size: 28px;
  color: #4ECDC4;
  margin: 0 0 12px;
}

.home__example p {
  color: #aaa;
  font-size: 15px;
  margin: 0 0 20px;
}

.home__example-formula {
  font-family: 'Courier New', monospace;
  font-size: 22px;
  color: #ccc;
  margin-bottom: 24px;
}

.home__example-formula strong {
  color: #FFD700;
  font-size: 28px;
}

.home__example-visual {
  font-size: 28px;
  margin-bottom: 16px;
  letter-spacing: 4px;
}

.home__example-char {
  color: #FFD700;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}

.home__example-bar {
  color: #4ECDC4;
  font-weight: bold;
  margin: 0 8px;
}

.home__example-vector {
  font-family: 'Courier New', monospace;
  font-size: 18px;
  color: #FFD700;
  margin-bottom: 24px;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
</style>
