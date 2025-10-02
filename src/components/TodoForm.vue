<template>
  <form @submit.prevent="onAdd" class="flex gap-2 mb-4">
    <input v-model="title" placeholder="Add new todo..." class="flex-1 border p-2 rounded-l" />
    <button class="bg-blue-600 text-white px-4 rounded-r">Add</button>
  </form>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue'
const emit = defineEmits<{
  (e: 'add', title: string): void
}>()

const title = ref('')

function onAdd() {
  const t = title.value.trim()
  if (!t) return
  emit('add', t)
  title.value = ''
}
</script>
