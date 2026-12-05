<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/cart'

const { t, locale } = useI18n()
const cartStore = useCartStore()

const { items, totalCount, totalPrice } = storeToRefs(cartStore)

const formattedTotal = computed(() => {
  return totalPrice.value.toLocaleString('uk-UA')
})

function formatPrice(price) {
  return price.toLocaleString('uk-UA')
}
</script>

<template>
  <main class="cart-page">
    <h1>{{ t('cart.title') }}</h1>

    <section v-if="items.length === 0" class="empty-cart">
      <p>{{ t('cart.empty') }}</p>

      <RouterLink to="/catalog" class="catalog-link">
        {{ t('cart.continueShopping') }}
      </RouterLink>
    </section>

    <section v-else class="cart-content">
      <article
        v-for="item in items"
        :key="item.id"
        class="cart-item"
      >
        <div class="item-info">
          <h2>{{ item.title }}</h2>

          <p>
            {{ t('cart.quantity') }}: {{ item.qty }}
          </p>
        </div>

        <div class="item-actions">
          <strong>
            {{ formatPrice(item.price * item.qty) }}
            {{ t('common.currency') }}
          </strong>

          <button @click="cartStore.remove(item.id)">
            {{ t('cart.remove') }}
          </button>
        </div>
      </article>

      <div class="cart-summary">
        <p>
          {{ t('cart.items') }}: {{ totalCount }}
        </p>

        <h2>
          {{ t('cart.total') }}:
          {{ formattedTotal }} {{ t('common.currency') }}
        </h2>

        <button class="clear-button" @click="cartStore.clear()">
          {{ t('cart.clear') }}
        </button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.cart-page {
  width: min(950px, 90%);
  min-height: 75vh;
  margin: 0 auto;
  padding: 55px 0 80px;
}

.cart-page > h1 {
  margin-bottom: 35px;
  color: var(--text-color);
  font-size: 34px;
  text-align: center;
}

.empty-cart {
  padding: 55px 20px;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--card-color);
  text-align: center;
}

.empty-cart p {
  margin-bottom: 20px;
  color: var(--muted-color);
}

.catalog-link {
  display: inline-block;
  padding: 12px 20px;
  border-radius: 8px;
  background: var(--accent-color);
  color: white;
  text-decoration: none;
}

.cart-content {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 22px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--card-color);
}

.item-info h2 {
  margin-bottom: 8px;
  color: var(--text-color);
  font-size: 18px;
}

.item-info p {
  color: var(--muted-color);
  font-size: 14px;
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.item-actions strong {
  color: var(--text-color);
  white-space: nowrap;
}

.item-actions button,
.clear-button {
  padding: 9px 14px;
  border: none;
  border-radius: 7px;
  background: #dc2626;
  color: white;
  cursor: pointer;
}

.cart-summary {
  margin-top: 15px;
  padding: 25px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--card-color);
  text-align: right;
}

.cart-summary p {
  margin-bottom: 12px;
  color: var(--muted-color);
}

.cart-summary h2 {
  margin-bottom: 20px;
  color: var(--text-color);
}

@media (max-width: 600px) {
  .cart-item {
    align-items: flex-start;
    flex-direction: column;
  }

  .item-actions {
    width: 100%;
    justify-content: space-between;
  }
}
</style>