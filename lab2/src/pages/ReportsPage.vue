
<script setup>
import { computed } from 'vue'

const users = JSON.parse(localStorage.getItem('users') || '[]')

const totalUsers = computed(() => users.length)
const totalAdmins = computed(() => 1)
const totalReports = computed(() => 3)
</script>

<template>
  <section class="reports-page">
    <h2>Звіти</h2>
    <p>Загальна статистика системи</p>

    <div class="reports-grid">
      <div class="report-card">
        <h3>Користувачі</h3>
        <strong>{{ totalUsers }}</strong>
      </div>

      <div class="report-card">
        <h3>Адміністратори</h3>
        <strong>{{ totalAdmins }}</strong>
      </div>

      <div class="report-card">
        <h3>Типи звітів</h3>
        <strong>{{ totalReports }}</strong>
      </div>
    </div>
  </section>
</template>
