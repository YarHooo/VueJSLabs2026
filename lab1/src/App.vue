
<script setup>
import { ref, reactive, computed, watch } from 'vue'

import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskStats from './components/TaskStats.vue'

const loadTasks = () => {
  try {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch {
    return []
  }
}

const tasks = ref(loadTasks())
const editingTask = ref(null)

const filters = reactive({
  title: '',
  description: '',
  status: 'all',
  dateFrom: '',
  dateTo: '',
  priority: 'all',
})

const currentPage = ref(1)
const pageSize = 5

const totalTasks = computed(() => tasks.value.length)

const activeTasks = computed(() =>
  tasks.value.filter(task => task.status === 'active').length
)

const completedTasks = computed(() =>
  tasks.value.filter(task => task.status === 'done').length
)

const filteredTasks = computed(() => {
  return tasks.value.filter(task => {
    const titleMatch = task.title
      .toLowerCase()
      .includes(filters.title.toLowerCase())

    const descriptionMatch = task.description
      .toLowerCase()
      .includes(filters.description.toLowerCase())

    const statusMatch =
      filters.status === 'all' || task.status === filters.status

    const priorityMatch =
      filters.priority === 'all' || task.priority === filters.priority

    const taskDate = task.createdAt.slice(0, 10)

    const dateFromMatch =
      !filters.dateFrom || taskDate >= filters.dateFrom

    const dateToMatch =
      !filters.dateTo || taskDate <= filters.dateTo

    return (
      titleMatch &&
      descriptionMatch &&
      statusMatch &&
      priorityMatch &&
      dateFromMatch &&
      dateToMatch
    )
  })
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredTasks.value.length / pageSize))
)

const paginatedTasks = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredTasks.value.slice(start, start + pageSize)
})

const saveTask = (taskData) => {
  if (!taskData.title.trim() || !taskData.description.trim()) return

  if (editingTask.value) {
    const index = tasks.value.findIndex(
      task => task.id === editingTask.value.id
    )

    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...taskData,
      }
    }

    editingTask.value = null
  } else {
    tasks.value.push({
      id: Date.now(),
      title: taskData.title.trim(),
      description: taskData.description.trim(),
      status: 'active',
      createdAt: new Date().toISOString(),
      priority: taskData.priority,
    })
  }

  currentPage.value = 1
}

const toggleTask = (id) => {
  const task = tasks.value.find(task => task.id === id)

  if (task) {
    task.status = task.status === 'active' ? 'done' : 'active'
  }
}

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(task => task.id !== id)
}

const editTask = (task) => {
  editingTask.value = { ...task }
}

const cancelEdit = () => {
  editingTask.value = null
}

const resetFilters = () => {
  Object.assign(filters, {
    title: '',
    description: '',
    status: 'all',
    dateFrom: '',
    dateTo: '',
    priority: 'all',
  })
}

const updateFilters = (newFilters) => {
  Object.assign(filters, newFilters)
}

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

watch(filters, () => {
  currentPage.value = 1
}, { deep: true })

watch(totalPages, (pages) => {
  if (currentPage.value > pages) {
    currentPage.value = pages
  }
})

watch(tasks, (newTasks) => {
  localStorage.setItem('tasks', JSON.stringify(newTasks))
}, { deep: true })
</script>

<template>
  <main class="app">
    <header class="app-header">
      <h1>Мої завдання</h1>
      <p>Плануй, виконуй та контролюй свої справи</p>
    </header>

    <TaskStats
      :total="totalTasks"
      :active="activeTasks"
      :completed="completedTasks"
    />

    <TaskForm
      :editing-task="editingTask"
      @save="saveTask"
      @cancel="cancelEdit"
    />

    <TaskFilters
      :filters="filters"
      @update:filters="updateFilters"
      @reset="resetFilters"
    />

    <TaskList
      :tasks="paginatedTasks"
      @toggle="toggleTask"
      @delete="deleteTask"
      @edit="editTask"
    />

    <div v-if="filteredTasks.length" class="pagination">
      <button
        type="button"
        :disabled="currentPage === 1"
        @click="changePage(currentPage - 1)"
      >
        Назад
      </button>

      <span>
        Сторінка {{ currentPage }} з {{ totalPages }}
      </span>

      <button
        type="button"
        :disabled="currentPage === totalPages"
        @click="changePage(currentPage + 1)"
      >
        Далі
      </button>
    </div>
  </main>
</template>
