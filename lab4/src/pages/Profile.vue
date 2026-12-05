<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../stores/settings'

const { t } = useI18n()
const settingsStore = useSettingsStore()

const form = reactive({
  name: settingsStore.profile.name,
  email: settingsStore.profile.email,
  password: settingsStore.profile.password,
  phone: settingsStore.profile.phone
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  phone: ''
})

const notification = ref('')

function validateForm() {
  errors.name = ''
  errors.email = ''
  errors.password = ''
  errors.phone = ''

  let isValid = true

  if (!form.name.trim()) {
    errors.name = t('profile.errors.name')
    isValid = false
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(form.email)) {
    errors.email = t('profile.errors.email')
    isValid = false
  }

  if (form.password.length < 6) {
    errors.password = t('profile.errors.password')
    isValid = false
  }

  const phonePattern = /^\+?[\d\s()-]{7,20}$/

  if (!phonePattern.test(form.phone)) {
    errors.phone = t('profile.errors.phone')
    isValid = false
  }

  return isValid
}

function saveProfile() {
  if (!validateForm()) {
    return
  }

  settingsStore.saveProfile(form)

  notification.value = t('profile.success')

  setTimeout(() => {
    notification.value = ''
  }, 3000)
}
</script>

<template>
  <main class="profile-page">
    <section class="profile-card">
      <h1>{{ t('profile.title') }}</h1>

      <div v-if="notification" class="notification">
        {{ notification }}
      </div>

      <form @submit.prevent="saveProfile">
        <div class="form-group">
          <label for="name">{{ t('profile.name') }}</label>

          <input
            id="name"
            v-model="form.name"
            type="text"
            autocomplete="name"
          />

          <span v-if="errors.name" class="error">
            {{ errors.name }}
          </span>
        </div>

        <div class="form-group">
          <label for="email">{{ t('profile.email') }}</label>

          <input
            id="email"
            v-model="form.email"
            type="email"
            autocomplete="email"
          />

          <span v-if="errors.email" class="error">
            {{ errors.email }}
          </span>
        </div>

        <div class="form-group">
          <label for="password">{{ t('profile.password') }}</label>

          <input
            id="password"
            v-model="form.password"
            type="password"
            autocomplete="new-password"
          />

          <span v-if="errors.password" class="error">
            {{ errors.password }}
          </span>
        </div>

        <div class="form-group">
          <label for="phone">{{ t('profile.phone') }}</label>

          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            autocomplete="tel"
          />

          <span v-if="errors.phone" class="error">
            {{ errors.phone }}
          </span>
        </div>

        <button type="submit">
          {{ t('profile.save') }}
        </button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.profile-page {
  display: flex;
  justify-content: center;
  width: 90%;
  min-height: 75vh;
  margin: 0 auto;
  padding: 55px 0 80px;
}

.profile-card {
  width: 100%;
  max-width: 550px;
  height: fit-content;
  padding: 35px;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--card-color);
}

.profile-card h1 {
  margin-bottom: 30px;
  color: var(--text-color);
  font-size: 30px;
  text-align: center;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.form-group label {
  color: var(--text-color);
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  outline: none;
  background: var(--background-color);
  color: var(--text-color);
  font-size: 15px;
}

.form-group input:focus {
  border-color: var(--accent-color);
}

.error {
  color: #dc2626;
  font-size: 13px;
}

.profile-card form > button {
  width: 100%;
  margin-top: 10px;
  padding: 13px;
  border: none;
  border-radius: 8px;
  background: var(--accent-color);
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.profile-card form > button:hover {
  opacity: 0.85;
}

.notification {
  margin-bottom: 20px;
  padding: 13px;
  border-radius: 8px;
  background: #166534;
  color: white;
  text-align: center;
}
</style>