<script setup lang="ts">
interface Task {
  id: string
  title: string
  done: boolean
}

defineProps<{ task: Task }>()

const emit = defineEmits<{
  toggle: [task: Task]
  delete: [id: string]
}>()
</script>

<template>
  <li
    style="
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-bottom: 1px solid #e5e9ed;
    "
  >
    <input
      type="checkbox"
      :checked="task.done"
      style="width: 18px; height: 18px; accent-color: #42b883; cursor: pointer"
      @change="emit('toggle', task)"
    />

    <span
      :style="{
        flex: '1',
        color: task.done ? '#999' : '#333',
        textDecoration: task.done ? 'line-through' : 'none',
      }"
    >
      {{ task.title }}
    </span>

    <RouterLink
      :to="'/tasks/' + task.id"
      style="color: #42b883; font-weight: 600; text-decoration: none"
    >
      Détails
    </RouterLink>

    <button
      style="
        border: 0;
        background: transparent;
        color: #c24141;
        font-weight: 600;
        cursor: pointer;
      "
      @click="emit('delete', task.id)"
    >
      Supprimer
    </button>
  </li>
</template>
