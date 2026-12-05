
<script setup>
const model = defineModel()

defineProps({
  label: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  }
})
</script>

<template>
  <div class="input-group">
    <label>{{ label }}</label>

    <input
      v-model="model"
      :type="type"
      :placeholder="placeholder"
    />

    <span v-if="error" class="input-error">
      {{ error }}
    </span>
  </div>
</template>
