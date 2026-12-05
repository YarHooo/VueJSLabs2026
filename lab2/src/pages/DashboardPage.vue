
<script setup>
import { inject } from 'vue'

const currentUser = inject('currentUser')
</script>

<template>
  <section class="dashboard-page">
    <h2>Dashboard</h2>

    <div v-if="currentUser" class="welcome-card">
      <h3>Вітаємо, {{ currentUser.name }}!</h3>
      <p>Ви успішно увійшли до панелі адміністратора.</p>
    </div>

    <div v-else class="welcome-card">
      <p>Інформація про користувача недоступна.</p>
    </div>

    <div class="dashboard-grid">
      <div class="dashboard-card">
        <h3>Користувачі</h3>
        <p>Перегляд та керування користувачами</p>
        <RouterLink to="/admin/users">Перейти</RouterLink>
      </div>

      <div class="dashboard-card">
        <h3>Звіти</h3>
        <p>Перегляд статистики та звітів</p>
        <RouterLink to="/admin/reports">Перейти</RouterLink>
      </div>
    </div>
  </section>
</template>
