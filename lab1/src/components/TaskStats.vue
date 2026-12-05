
<script setup>
defineProps({
  total: {
    type: Number,
    required: true,
  },
  active: {
    type: Number,
    required: true,
  },
  completed: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <section class="stats">
    <div class="stat-card">
      <span class="stat-number">{{ total }}</span>
      <span class="stat-label">Усього завдань</span>
    </div>

    <div class="stat-card">
      <span class="stat-number">{{ active }}</span>
      <span class="stat-label">Активних</span>
    </div>

    <div class="stat-card">
      <span class="stat-number">{{ completed }}</span>
      <span class="stat-label">Виконаних</span>
    </div>
  </section>
</template>
