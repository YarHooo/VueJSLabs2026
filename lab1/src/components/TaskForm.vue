
<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  editingTask: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])

const title = ref('')
const description = ref('')
const priority = ref('medium')

const resetForm = () => {
  title.value = ''
  description.value = ''
  priority.value = 'medium'
}

watch(
  () => props.editingTask,
  (task) => {
    if (task) {
      title.value = task.title
      description.value = task.description
      priority.value = task.priority
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

const submitForm = () => {
  if (!title.value.trim() || !description.value.trim()) return

  emit('save', {
    title: title.value.trim(),
    description: description.value.trim(),
    priority: priority.value,
  })

  resetForm()
}

const cancelEdit = () => {
  resetForm()
  emit('cancel')
}
</script>

<template>
  <section class="task-form">
    <h2>{{ editingTask ? 'Редагувати завдання' : 'Нове завдання' }}</h2>

    <form @submit.prevent="submitForm">
      <label for="title">Назва завдання</label>
      <input
        id="title"
        v-model="title"
        type="text"
        placeholder="Введіть назву"
        required
      />

      <label for="description">Опис</label>
      <textarea
        id="description"
        v-model="description"
        placeholder="Введіть опис завдання"
        required
      ></textarea>

      <label for="priority">Пріоритет</label>
      <select id="priority" v-model="priority">
        <option value="low">Низький</option>
        <option value="medium">Середній</option>
        <option value="high">Високий</option>
      </select>

      <div class="form-actions">
        <button type="submit">
          {{ editingTask ? 'Зберегти зміни' : 'Додати завдання' }}
        </button>

        <button
          v-if="editingTask"
          type="button"
          class="cancel-button"
          @click="cancelEdit"
        >
          Скасувати
        </button>
      </div>
    </form>
  </section>
</template>
