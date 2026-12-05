
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const users = JSON.parse(localStorage.getItem('users') || '[]')

const user = computed(() => {
  return users[Number(route.params.id)]
})
</script>

<template>
  <section class="user-details">
    <h2>Деталі користувача</h2>

    <div v-if="user" class="user-card">
      <h3>{{ user.name }}</h3>
      <p>Email: {{ user.email }}</p>
      <p>ID: {{ route.params.id }}</p>
    </div>

    <p v-else class="empty-message">
      Користувача не знайдено
    </p>

    <RouterLink to="/admin/users" class="back-link">
      Повернутися до списку
    </RouterLink>
  </section>
</template>
