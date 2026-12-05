<script setup>
import { watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from './stores/settings'
import { useCartStore } from './stores/cart'

const settingsStore = useSettingsStore()
const cartStore = useCartStore()

const { locale } = storeToRefs(settingsStore)
const { t, locale: i18nLocale } = useI18n()

watch(
  locale,
  (newLocale) => {
    i18nLocale.value = newLocale
  },
  { immediate: true }
)

function changeLocale(event) {
  settingsStore.setLocale(event.target.value)
}
</script>

<template>
  <div class="app">
    <header class="header">
      <div class="header-content">
        <RouterLink to="/catalog" class="logo">
          {{ t('app.name') }}
        </RouterLink>

        <nav class="navigation">
          <RouterLink to="/catalog">
            {{ t('app.catalog') }}
          </RouterLink>

          <RouterLink to="/cart">
            {{ t('app.cart') }}
            <span class="cart-count">{{ cartStore.totalCount }}</span>
          </RouterLink>

          <RouterLink to="/profile">
            {{ t('app.profile') }}
          </RouterLink>
        </nav>

        <div class="language-switch">
          <label for="language">{{ t('common.language') }}:</label>

          <select
            id="language"
            :value="locale"
            @change="changeLocale"
          >
            <option value="ua">{{ t('common.ua') }}</option>
            <option value="en">{{ t('common.en') }}</option>
          </select>
        </div>
      </div>
    </header>

    <RouterView />

    <footer class="footer">
      <p>TECHSTORE © 2026</p>
    </footer>
  </div>
</template>