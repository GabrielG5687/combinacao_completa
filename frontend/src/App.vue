<template>
  <div class="app">
    <header class="app__header">
      <div class="app__container">
        <router-link to="/" class="app__logo">
          <span class="app__logo-star">★</span>
          <span class="app__logo-text">Bola & Traço</span>
        </router-link>
        <nav class="app__nav">
          <router-link
            v-for="link in links"
            :key="link.path"
            :to="link.path"
            class="app__link"
            active-class="app__link--active"
          >
            {{ link.label }}
          </router-link>
        </nav>
      </div>
    </header>

    <main class="app__main">
      <div class="app__container">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>

    <footer class="app__footer">
      <div class="app__container">
        <p>Bola & Traço — Plataforma educacional de combinatória</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const links = [
  { path: '/', label: 'Início' },
  { path: '/solve', label: 'Resolver' },
  { path: '/visualize', label: 'Visualizar' },
  { path: '/enumerate', label: 'Enumerar' },
  { path: '/learn', label: 'Aprender' }
]
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: #0f0f23;
  color: #eee;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

a {
  color: #4ECDC4;
  text-decoration: none;
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type='number'] {
  -moz-appearance: textfield;
}
</style>

<style scoped>
.app__header {
  background: #1a1a2e;
  border-bottom: 1px solid rgba(78, 205, 196, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
}

.app__container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}

.app__header .app__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.app__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: #eee;
  text-decoration: none;
}

.app__logo-star {
  color: #FFD700;
  font-size: 24px;
}

.app__logo-text {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app__nav {
  display: flex;
  gap: 4px;
}

.app__link {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #aaa;
  transition: all 0.2s;
}

.app__link:hover {
  color: #eee;
  background: rgba(78, 205, 196, 0.08);
}

.app__link--active {
  color: #4ECDC4;
  background: rgba(78, 205, 196, 0.12);
}

.app__main {
  flex: 1;
  padding: 40px 0;
}

.app__footer {
  background: #1a1a2e;
  border-top: 1px solid rgba(78, 205, 196, 0.05);
  padding: 20px 0;
  text-align: center;
}

.app__footer p {
  color: #555;
  font-size: 13px;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
