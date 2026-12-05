
<script setup>
defineProps({
  article: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="news-card">
    <img :src="article.image" :alt="article.title" />

    <div class="news-content">
      <span class="news-date">{{ article.date }}</span>

      <h2>{{ article.title }}</h2>

      <p>{{ article.description }}</p>

      <RouterLink :to="`/article/${article.id}`">
        Читати новину →
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.news-card {
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: var(--card-color);
  transition: transform 0.25s, border-color 0.25s;
}

.news-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent-color);
}

.news-card img {
  display: block;
  width: 100%;
  height: 210px;
  object-fit: cover;
}

.news-content {
  padding: 22px;
}

.news-date {
  color: var(--accent-color);
  font-size: 12px;
}

.news-content h2 {
  margin: 12px 0;
  color: var(--text-color);
  font-size: 20px;
}

.news-content p {
  margin-bottom: 20px;
  color: var(--muted-color);
  font-size: 14px;
  line-height: 1.6;
}

.news-content a {
  color: var(--accent-color);
  font-weight: 600;
  text-decoration: none;
}

.news-content a:hover {
  text-decoration: underline;
}
</style>
