
<script setup>
import { provide } from 'vue'
import { useRouter } from 'vue-router'
import { currentUser, logout } from '../composables/useAuth'

const router = useRouter()

provide('currentUser', currentUser)

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin-layout">
    <header class="admin-header">
      <h1>Admin Panel</h1>

      <div class="admin-user">
        <span>{{ currentUser?.name }}</span>
        <button @click="handleLogout">Вийти</button>
      </div>
    </header>

    <div class="admin-body">
      <aside class="sidebar">
        <nav>
          <RouterLink to="/admin/dashboard">Dashboard</RouterLink>
          <RouterLink to="/admin/users">Users</RouterLink>
          <RouterLink to="/admin/reports">Reports</RouterLink>
        </nav>
      </aside>

      <main class="admin-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>
