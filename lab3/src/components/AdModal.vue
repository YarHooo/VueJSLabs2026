
<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <Transition name="modal">
    <div v-if="show" :class="$style.overlay" @click.self="emit('close')">
      <div :class="$style.modal">
        <button :class="$style.closeButton" @click="emit('close')">
          ×
        </button>

        <span :class="$style.label">SPECIAL OFFER</span>

        <h2>Відкрийте більше можливостей</h2>

        <p>
          Дізнавайтеся про нові технології, отримуйте корисну інформацію
          та залишайтеся в центрі подій.
        </p>

        <div :class="$style.banner">
          NEWSHUB
        </div>

        <button :class="$style.actionButton" @click="emit('close')">
          Зрозуміло
        </button>
      </div>
    </div>
  </Transition>
</template>

<style>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>

<style module src="./AdModal.module.css"></style>
