
<script setup>
import { ref } from 'vue'

const users = ref(
  JSON.parse(localStorage.getItem('users') || '[]')
)
</script>

<template>
  <section class="users-page">
    <h2>Користувачі</h2>
    <p>Список зареєстрованих користувачів</p>

    <div v-if="users.length" class="users-list">
      <div
        v-for="(user, index) in users"
        :key="user.email"
        class="user-card"
      >
        <div>
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
        </div>

        <RouterLink :to="`/admin/user/${index}`">
          Детальніше
        </RouterLink>
      </div>
    </div>

    <p v-else class="empty-message">
      Користувачів поки немає
    </p>
  </section>
</template>
