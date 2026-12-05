
<template>
  <main class="not-found-page">
    <h1>404</h1>
    <h2>Сторінку не знайдено</h2>
    <p>Схоже, такої сторінки не існує або її було переміщено.</p>

    <RouterLink to="/">
      Повернутися на головну
    </RouterLink>
  </main>
</template>

<style scoped>
.not-found-page {
  display: flex;
  min-height: 65vh;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 40px 20px;
  text-align: center;
}

.not-found-page h1 {
  color: var(--accent-color);
  font-size: 110px;
  line-height: 1;
}

.not-found-page h2 {
  margin: 20px 0 10px;
  color: var(--text-color);
  font-size: 28px;
}

.not-found-page p {
  margin-bottom: 25px;
  color: var(--muted-color);
}

.not-found-page a {
  padding: 12px 22px;
  border-radius: 8px;
  background: var(--accent-color);
  color: white;
  text-decoration: none;
}
</style>
