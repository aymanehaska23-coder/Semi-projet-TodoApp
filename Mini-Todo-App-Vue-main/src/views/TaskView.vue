<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface Task {
  id: string
  title: string
  done: boolean
}

const route = useRoute()
const router = useRouter()
const task = ref<Task | null>(null)

onMounted(async () => {
  try {
    const response = await fetch(`http://localhost:4000/tasks/${route.params.id}`)

    if (!response.ok) {
      router.push('/')
      return
    }

    task.value = await response.json()
  } catch {
    router.push('/')
  }
})
</script>

<template>
  <main
    style="
      max-width: 600px;
      margin: 48px auto;
      padding: 32px;
      color: #213547;
      font-family:
        Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    "
  >
    <div v-if="task">
      <h1 style="margin: 0 0 16px; color: #42b883; font-size: 32px">
        {{ task.title }}
      </h1>

      <p style="margin: 0 0 24px; color: #667085; font-size: 18px">
        {{ task.done ? 'Terminée' : 'En cours' }}
      </p>

      <RouterLink style="color: #42b883; font-weight: 600; text-decoration: none" to="/">
        Retour
      </RouterLink>
    </div>

    <p v-else style="margin: 0; color: #667085">Chargement...</p>
  </main>
</template>
