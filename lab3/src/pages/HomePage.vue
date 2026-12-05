
<script setup>
import { ref } from 'vue'
import { news } from '../data/news'
import NewsCard from '../components/NewsCard.vue'
import AdSlot from '../components/AdSlot.vue'
import AdModal from '../components/AdModal.vue'

const showAd = ref(false)
</script>

<template>
  <main class="home-page">
    <section class="hero">
      <span class="hero-label">LATEST NEWS</span>
      <h1>Світ у центрі <span>подій</span></h1>
      <p>Останні новини, технології та відкриття в одному місці.</p>
    </section>

    <section class="news-section">
      <div class="section-heading">
        <h2>Останні новини</h2>
        <span>{{ news.length }} статті</span>
      </div>

      <div class="news-grid">
        <NewsCard
          v-for="article in news"
          :key="article.id"
          :article="article"
        />
      </div>
    </section>

    <section class="advertising">
      <AdSlot
        title="Технології майбутнього"
        description="Дізнайтеся більше про світ інновацій."
        @open="showAd = true"
      />
    </section>

    <AdModal :show="showAd" @close="showAd = false" />
  </main>
</template>

<style scoped>
.home-page {
  width: min(1100px, 86%);
  margin: 0 auto;
  padding: 55px 0 80px;
}

.hero {
  padding: 65px 30px;
  margin-bottom: 55px;
  border-radius: 18px;
  background: linear-gradient(120deg, var(--card-color), var(--bg-color));
  text-align: center;
}

.hero-label {
  color: var(--accent-color);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
}

.hero h1 {
  margin: 20px 0 12px;
  color: var(--text-color);
  font-size: clamp(36px, 6vw, 58px);
}

.hero h1 span {
  color: var(--accent-color);
}

.hero p {
  color: var(--muted-color);
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 25px;
}

.section-heading h2 {
  color: var(--text-color);
  font-size: 26px;
}

.section-heading span {
  color: var(--muted-color);
  font-size: 13px;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.advertising {
  margin-top: 45px;
}

@media (max-width: 850px) {
  .news-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .news-grid {
    grid-template-columns: 1fr;
  }
}
</style>
