
<script setup>
</script>

<template>
  <div class="home-page">
    <div class="home-card">
      <h1>Vue Admin Panel</h1>
      <p>Панель керування користувачами та звітами</p>

      <div class="home-actions">
        <RouterLink to="/login" class="primary-button">
          Увійти
        </RouterLink>

        <RouterLink to="/register" class="secondary-button">
          Реєстрація
        </RouterLink>
      </div>
    </div>
  </div>
</template>
