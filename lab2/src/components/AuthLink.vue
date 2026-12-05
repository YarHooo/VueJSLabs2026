
<script setup>
defineProps({
  text: {
    type: String,
    required: true
  },
  linkText: {
    type: String,
    required: true
  },
  to: {
    type: String,
    required: true
  }
})

defineEmits(['navigate'])
</script>

<template>
  <p class="auth-link">
    {{ text }}
    <RouterLink :to="to" @click="$emit('navigate')">
      {{ linkText }}
    </RouterLink>
  </p>
</template>
