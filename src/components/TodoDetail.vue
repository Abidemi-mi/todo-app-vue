<template>
  <div class="max-w-md mx-auto p-6 bg-white rounded shadow">
    <h1 class="text-2xl font-bold mb-4">Todo Detail</h1>
    <div v-if="isLoading">Loading...</div>
    <div v-else-if="isError" class="text-red-500">Error loading todo</div>
    <div v-else>
      <p><strong>ID:</strong> {{ todo.id }}</p>
      <p class="mb-2"><strong>Title:</strong> {{ todo.title }}</p>
      <p><strong>Status:</strong> {{ todo.completed ? '✅ Completed' : '❌ Not completed' }}</p>
      <div class="flex gap-2 mt-4">
        <button @click="startEdit" class="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
        <button @click="remove" class="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
      </div>
      <div v-if="editing" class="mt-4">
        <input v-model="title" class="w-full border p-2 mb-2" />
        <div class="flex gap-2">
          <button @click="save" class="bg-green-500 text-white px-3 py-1 rounded">Save</button>
          <button @click="cancel" class="bg-gray-400 text-white px-3 py-1 rounded">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { getTodo, updateTodo, deleteTodo } from '@/lib/api'
import { useRouter } from 'vue-router'

const props = defineProps<{ id: string }>()

const queryClient = useQueryClient()
const router = useRouter()

const { data: todo, isLoading, isError } = useQuery({
  queryKey: ['todo', props.id],
  queryFn: () => getTodo(props.id)
})

const editing = ref(false)
const title = ref('')

const updateMutation = useMutation({
  mutationFn: updateTodo,
  onSuccess: (res) => {
    queryClient.setQueryData(['todo', props.id], res)
    queryClient.invalidateQueries(['todos'])
    editing.value = false
  }
})

const deleteMutation = useMutation({
  mutationFn: deleteTodo,
  onSuccess: () => {
    queryClient.invalidateQueries(['todos'])
    router.push('/todo')
  }
})

function startEdit() {
  if (todo) {
    editing.value = true
    title.value = todo.title
  }
}

function save() {
  if (!title.value.trim()) return
  updateMutation.mutate({ ...todo, title: title.value.trim() })
}

function cancel() {
  editing.value = false
}

function remove() {
  deleteMutation.mutate(todo.id)
}
</script>
