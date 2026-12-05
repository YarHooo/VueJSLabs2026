
<script setup>
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['toggle', 'delete', 'edit'])
</script>

<template>
  <section class="task-list">
    <h2>Список завдань</h2>

    <div v-if="tasks.length === 0" class="empty-state">
      Завдань не знайдено
    </div>

    <div v-else class="tasks">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @delete="emit('delete', $event)"
        @edit="emit('edit', $event)"
      />
    </div>
  </section>
</template>
