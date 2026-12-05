
<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/cart'
import { products } from '../data/products'

const { t, locale } = useI18n()
const cartStore = useCartStore()

const notification = ref('')

function addToCart(product) {
  cartStore.add({
    id: product.id,
    title: product.title[locale.value],
    price: product.price
  })

  notification.value = t('catalog.added')

  setTimeout(() => {
    notification.value = ''
  }, 2000)
}
</script>

<template>
  <main class="catalog-page">
    <section class="catalog-heading">
      <h1>{{ t('catalog.title') }}</h1>
      <p>{{ t('catalog.subtitle') }}</p>
    </section>

    <div v-if="notification" class="notification">
      {{ notification }}
    </div>

    <section class="products-grid">
      <article
        v-for="product in products"
        :key="product.id"
        class="product-card"
      >
        <img :src="product.image" :alt="product.title[locale]" />

        <div class="product-info">
          <h2>{{ product.title[locale] }}</h2>

          <p>{{ product.description[locale] }}</p>

          <div class="product-bottom">
            <span class="price">
              {{ product.price.toLocaleString('uk-UA') }}
              {{ t('common.currency') }}
            </span>

            <button @click="addToCart(product)">
              {{ t('catalog.addToCart') }}
            </button>
          </div>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.catalog-page {
  width: min(1150px, 90%);
  min-height: 75vh;
  margin: 0 auto;
  padding: 55px 0 80px;
}

.catalog-heading {
  margin-bottom: 40px;
  text-align: center;
}

.catalog-heading h1 {
  margin-bottom: 12px;
  color: var(--text-color);
  font-size: 38px;
}

.catalog-heading p {
  color: var(--muted-color);
}

.notification {
  margin-bottom: 25px;
  padding: 14px 20px;
  border-radius: 8px;
  background: #166534;
  color: white;
  text-align: center;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

.product-card {
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--card-color);
  transition: transform 0.2s, border-color 0.2s;
}

.product-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent-color);
}

.product-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.product-info {
  padding: 20px;
}

.product-info h2 {
  min-height: 48px;
  margin-bottom: 10px;
  color: var(--text-color);
  font-size: 18px;
}

.product-info p {
  min-height: 45px;
  margin-bottom: 20px;
  color: var(--muted-color);
  font-size: 14px;
  line-height: 1.5;
}

.product-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.price {
  color: var(--text-color);
  font-weight: 700;
}

.product-bottom button {
  padding: 10px 14px;
  border: none;
  border-radius: 7px;
  background: var(--accent-color);
  color: white;
}

.product-bottom button:hover {
  opacity: 0.85;
}

@media (max-width: 850px) {
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 550px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
