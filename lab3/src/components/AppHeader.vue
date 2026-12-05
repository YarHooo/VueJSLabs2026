
<script setup>
import { currentTheme, toggleTheme } from '../composables/useTheme'
</script>

<template>
  <header class="header">
    <RouterLink to="/" class="logo">
      NEWS<span>HUB</span>
    </RouterLink>

    <nav class="navigation">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>

    <button class="theme-button" @click="toggleTheme">
      {{ currentTheme === 'dark' ? '☀ Light' : '☾ Dark' }}
    </button>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 7%;
  border-bottom: 1px solid var(--border-color);
}

.logo {
  color: var(--text-color);
  font-size: 24px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -1px;
}

.logo span {
  color: var(--accent-color);
}

.navigation {
  display: flex;
  gap: 30px;
}

.navigation a {
  color: var(--text-color);
  text-decoration: none;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.navigation a:hover,
.navigation a.active-link {
  opacity: 1;
  color: var(--accent-color);
}

.theme-button {
  padding: 9px 16px;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  background: var(--card-color);
  color: var(--text-color);
  cursor: pointer;
}
</style>
