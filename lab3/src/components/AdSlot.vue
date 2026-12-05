
<script setup>
defineProps({
  title: {
    type: String,
    default: 'Реклама'
  },
  description: {
    type: String,
    default: 'Відкрийте для себе нові можливості разом із нашими партнерами.'
  }
})

const emit = defineEmits(['open'])
</script>

<template>
  <div class="ad-slot" @click="emit('open')">
    <span class="ad-label">ADVERTISEMENT</span>

    <div class="ad-content">
      <div>
        <h3>{{ title }}</h3>
        <p>{{ description }}</p>
      </div>

      <button>Дізнатися більше ↗</button>
    </div>
  </div>
</template>

<style scoped>
.ad-slot {
  padding: 25px 30px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--card-color);
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}

.ad-slot:hover {
  transform: translateY(-3px);
  border-color: var(--accent-color);
}

.ad-label {
  color: var(--muted-color);
  font-size: 10px;
  letter-spacing: 2px;
}

.ad-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 12px;
}

.ad-content h3 {
  margin-bottom: 6px;
  color: var(--text-color);
}

.ad-content p {
  color: var(--muted-color);
  font-size: 14px;
}

.ad-content button {
  flex-shrink: 0;
  padding: 10px 16px;
  border: none;
  border-radius: 7px;
  background: var(--accent-color);
  color: white;
  cursor: pointer;
}

@media (max-width: 600px) {
  .ad-content {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
