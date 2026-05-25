import { defineStore } from 'pinia'
import { ref } from 'vue'

interface Task {
  id: string
  title: string
  done: boolean
}

const API_URL = 'http://localhost:4000/tasks'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchTasks() {
    try {
      error.value = null
      const response = await fetch(API_URL)
      tasks.value = await response.json()
    } catch {
      error.value = 'Impossible de charger les tâches.'
    } finally {
      loading.value = false
    }
  }

  async function addTask(title: string) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, done: false }),
    })

    const task = await response.json()
    tasks.value.push(task)
  }

  async function deleteTask(id: string) {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })

    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  async function toggleTask(task: Task) {
    const response = await fetch(`${API_URL}/${task.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...task, done: !task.done }),
    })

    const updatedTask = await response.json()
    const index = tasks.value.findIndex((item) => item.id === task.id)

    if (index !== -1) {
      tasks.value[index] = updatedTask
    }
  }

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    deleteTask,
    toggleTask,
  }
})
