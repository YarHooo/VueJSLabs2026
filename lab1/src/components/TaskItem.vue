
<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle', 'delete', 'edit'])

const formatDate = (date) => {
  return new Date(date).toLocaleString('uk-UA')
}
</script>

<template>
  <article class="task-item" :class="{ completed: task.status === 'done' }">
    <div class="task-content">
      <div class="task-heading">
        <h3>{{ task.title }}</h3>

        <span class="priority" :class="task.priority">
          {{ 
            task.priority === 'high'
              ? 'Високий'
              : task.priority === 'medium'
                ? 'Середній'
                : 'Низький'
          }}
        </span>
      </div>

      <p>{{ task.description }}</p>

      <div class="task-meta">
        <span>
          {{ task.status === 'done' ? 'Виконано' : 'Активне' }}
        </span>
        <span>Створено: {{ formatDate(task.createdAt) }}</span>
      </div>
    </div>

    <div class="task-actions">
      <button
        type="button"
        @click="emit('toggle', task.id)"
      >
        {{ task.status === 'done' ? 'Повернути' : 'Виконано' }}
      </button>

      <button
        type="button"
        @click="emit('edit', task)"
      >
        Редагувати
      </button>

      <button
        type="button"
        class="delete-button"
        @click="emit('delete', task.id)"
      >
        Видалити
      </button>
    </div>
  </article>
</template>
