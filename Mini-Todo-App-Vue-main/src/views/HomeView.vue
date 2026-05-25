<script setup lang="ts">
import TodoItem from '@/components/TodoItem.vue'
import { useTaskStore } from '@/stores/tasks'
import { onMounted, ref } from 'vue'

const store = useTaskStore()
const newTitle = ref('')

onMounted(() => {
  store.fetchTasks()
})

async function handleAdd() {
  if (!newTitle.value.trim()) {
    return
  }

  await store.addTask(newTitle.value)
  newTitle.value = ''
}
</script>

<template>
  <main
    style="
      max-width: 640px;
      margin: 48px auto;
      padding: 32px;
      color: #213547;
      font-family:
        Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    "
  >
    <h1 style="margin: 0 0 24px; font-size: 32px; font-weight: 700; color: #1f2933">
      Mes Tâches ({{ store.tasks.length }})
    </h1>

    <div style="display: flex; gap: 12px; margin-bottom: 24px">
      <input
        v-model="newTitle"
        type="text"
        placeholder="Nouvelle tâche"
        style="
          flex: 1;
          min-width: 0;
          padding: 12px 14px;
          border: 1px solid #d7dde2;
          border-radius: 8px;
          font-size: 16px;
          outline-color: #42b883;
        "
        @keyup.enter="handleAdd"
      />
      <button
        style="
          padding: 12px 18px;
          border: 0;
          border-radius: 8px;
          background: #42b883;
          color: white;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
        "
        @click="handleAdd"
      >
        Ajouter
      </button>
    </div>

    <p v-if="store.loading" style="margin: 0; color: #667085">Chargement...</p>
    <p v-else-if="store.tasks.length === 0" style="margin: 0; color: #667085">Aucune tâche.</p>

    <ul v-else style="display: grid; gap: 10px; margin: 0; padding: 0; list-style: none">
      <TodoItem
        v-for="task in store.tasks"
        :key="task.id"
        :task="task"
        @toggle="store.toggleTask"
        @delete="store.deleteTask"
      />
    </ul>
  </main>
</template>
