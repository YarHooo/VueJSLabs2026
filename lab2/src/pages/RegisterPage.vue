
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '../layouts/AuthLayout.vue'
import BaseInput from '../components/BaseInput.vue'
import AuthLink from '../components/AuthLink.vue'
import { register } from '../composables/useAuth'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')

function handleRegister() {
  errorMessage.value = ''

  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    errorMessage.value = 'Заповніть усі поля'
    return
  }

  if (password.value.length < 6) {
    errorMessage.value = 'Пароль повинен містити щонайменше 6 символів'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Паролі не збігаються'
    return
  }

  const result = register(name.value, email.value, password.value)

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
      <h2>Реєстрація</h2>
      <p>Створіть новий обліковий запис</p>
    </template>

    <form @submit.prevent="handleRegister">
      <BaseInput
        v-model="name"
        label="Ім'я"
        placeholder="Ваше ім'я"
      />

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
        placeholder="Мінімум 6 символів"
      />

      <BaseInput
        v-model="confirmPassword"
        label="Підтвердження пароля"
        type="password"
        placeholder="Повторіть пароль"
      />

      <p v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </p>

      <button type="submit">Зареєструватися</button>
    </form>

    <template #footer>
      <AuthLink
        text="Вже маєте акаунт?"
        link-text="Увійти"
        to="/login"
        @navigate="clearError"
      />
    </template>
  </AuthLayout>
</template>
