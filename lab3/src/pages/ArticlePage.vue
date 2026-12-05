
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { news } from '../data/news'
import AdSlot from '../components/AdSlot.vue'
import AdModal from '../components/AdModal.vue'

const route = useRoute()
const showAd = ref(false)

const article = computed(() => {
  return news.find((item) => item.id === Number(route.params.id))
})
</script>

<template>
  <main class="article-page">
    <div v-if="article" class="article-content">
      <RouterLink to="/" class="back-link">
        ← Назад до новин
      </RouterLink>

      <span class="article-date">{{ article.date }}</span>

      <h1>{{ article.title }}</h1>

      <img :src="article.image" :alt="article.title" />

      <p class="article-description">
        {{ article.description }}
      </p>

      <div class="article-text">
        {{ article.content }}
      </div>

      <div class="advertising">
        <AdSlot
          title="Реклама для читачів NEWSHUB"
          description="Відкрийте для себе щось нове."
          @open="showAd = true"
        />
      </div>
    </div>

    <div v-else class="not-found">
      <h1>Новину не знайдено</h1>
      <RouterLink to="/">Повернутися на головну</RouterLink>
    </div>

    <AdModal :show="showAd" @close="showAd = false" />
  </main>
</template>

<style scoped>
.article-page {
  width: min(850px, 86%);
  min-height: 65vh;
  margin: 0 auto;
  padding: 55px 0 80px;
}

.back-link {
  display: inline-block;
  margin-bottom: 30px;
  color: var(--accent-color);
  text-decoration: none;
}

.article-date {
  display: block;
  margin-bottom: 15px;
  color: var(--muted-color);
  font-size: 13px;
}

.article-content h1 {
  margin-bottom: 25px;
  color: var(--text-color);
  font-size: clamp(30px, 5vw, 46px);
  line-height: 1.2;
}

.article-content > img {
  width: 100%;
  max-height: 440px;
  border-radius: 14px;
  object-fit: cover;
}

.article-description {
  margin: 25px 0;
  color: var(--muted-color);
  font-size: 19px;
  line-height: 1.6;
}

.article-text {
  color: var(--text-color);
  font-size: 16px;
  line-height: 1.9;
}

.advertising {
  margin-top: 45px;
}

.not-found {
  padding: 80px 0;
  color: var(--text-color);
  text-align: center;
}

.not-found a {
  display: inline-block;
  margin-top: 20px;
  color: var(--accent-color);
}

@media (max-width: 600px) {
  .article-page {
    padding-top: 35px;
  }
}
</style>
