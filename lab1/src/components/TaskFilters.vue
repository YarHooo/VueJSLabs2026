
<script setup>
import { VueDatePicker } from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

const props = defineProps({
  filters: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:filters', 'reset'])

const updateFilter = (key, value) => {
  emit('update:filters', {
    ...props.filters,
    [key]: value,
  })
}
</script>

<template>
  <section class="filters">
    <h2>Фільтри</h2>

    <div class="filter-grid">
      <div>
        <label for="filter-title">Назва</label>
        <input
          id="filter-title"
          type="text"
          :value="filters.title"
          @input="updateFilter('title', $event.target.value)"
          placeholder="Пошук за назвою"
        />
      </div>

      <div>
        <label for="filter-description">Опис</label>
        <input
          id="filter-description"
          type="text"
          :value="filters.description"
          @input="updateFilter('description', $event.target.value)"
          placeholder="Пошук за описом"
        />
      </div>

      <div>
        <label for="filter-status">Статус</label>
        <select
          id="filter-status"
          :value="filters.status"
          @change="updateFilter('status', $event.target.value)"
        >
          <option value="all">Усі</option>
          <option value="active">Активні</option>
          <option value="done">Виконані</option>
        </select>
      </div>

      <div>
        <label for="filter-priority">Пріоритет</label>
        <select
          id="filter-priority"
          :value="filters.priority"
          @change="updateFilter('priority', $event.target.value)"
        >
          <option value="all">Усі</option>
          <option value="low">Низький</option>
          <option value="medium">Середній</option>
          <option value="high">Високий</option>
        </select>
      </div>

      <div>
        <label>Дата створення від</label>
        <VueDatePicker
          :model-value="filters.dateFrom || null"
          model-type="yyyy-MM-dd"
          :enable-time-picker="false"
          @update:model-value="updateFilter('dateFrom', $event || '')"
        />
      </div>

      <div>
        <label>Дата створення до</label>
        <VueDatePicker
          :model-value="filters.dateTo || null"
          model-type="yyyy-MM-dd"
          :enable-time-picker="false"
          @update:model-value="updateFilter('dateTo', $event || '')"
        />
      </div>
    </div>

    <button
      type="button"
      class="reset-button"
      @click="emit('reset')"
    >
      Очистити фільтри
    </button>
  </section>
</template>
