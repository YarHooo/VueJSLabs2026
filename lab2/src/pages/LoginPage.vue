
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '../layouts/AuthLayout.vue'
import BaseInput from '../components/BaseInput.vue'
import AuthLink from '../components/AuthLink.vue'
import { login } from '../composables/useAuth'

const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')

function handleLogin() {
  errorMessage.value = ''

  if (!email.value || !password.value) {
    errorMessage.value = 'Заповніть усі поля'
    return
  }

  const result = login(email.value, password.value)

  if (!result.success) {
    errorMessage.value = result.message
    return
  }

  router.push('/admin/dashboard')
}

function clearError() {
  errorMessage.value = ''
}
</script>

<template>
  <AuthLayout>
    <template #header>
      <h2>Вхід до системи</h2>
      <p>Увійдіть у свій обліковий запис</p>
    </template>

    <form @submit.prevent="handleLogin">
      <BaseInput
        v-model="email"
        label="Email"
        type="email"
        placeholder="example@email.com"
      />

      <BaseInput
        v-model="password"
        label="Пароль"
        type="password"
        placeholder="Введіть пароль"
      />

      <p v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </p>

      <button type="submit">Увійти</button>
    </form>

    <template #footer>
      <AuthLink
        text="Ще не маєте акаунта?"
        link-text="Зареєструватися"
        to="/register"
        @navigate="clearError"
      />
    </template>
  </AuthLayout>
</template>
