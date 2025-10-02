<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import TodoItem from "./TodoItem.vue";
import TodoForm from "./TodoForm.vue";
import Pagination from "./Pagination.vue";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todos = ref<Todo[]>([]);
const search = ref("");
const editingId = ref<number | null>(null);

const currentPage = ref(1);
const todosPerPage = 10;

// 🔎 Filter + Paginate
const filtered = computed(() => {
  const filteredTodos = todos.value.filter((todo) =>
    todo.title.toLowerCase().includes(search.value.toLowerCase())
  );

  const start = (currentPage.value - 1) * todosPerPage;
  return filteredTodos.slice(start, start + todosPerPage);
});

// 📡 Fetch from JSONPlaceholder
async function fetchTodos() {
  const res = await axios.get<Todo[]>(
    "https://jsonplaceholder.typicode.com/todos"
  );
  todos.value = res.data;
}

onMounted(fetchTodos);

// ➕ Add (simulated API)
async function handleAdd(title: string) {
  const res = await axios.post("https://jsonplaceholder.typicode.com/todos", {
    title,
    completed: false,
    userId: 1,
  });

  todos.value.unshift({
    id: res.data.id || Date.now(),
    title,
    completed: false,
  });
}

// ✏️ Edit
function startEdit(id: number) {
  editingId.value = id;
}
async function handleSave(id: number, newTitle: string) {
  await axios.put(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    title: newTitle,
  });

  const todo = todos.value.find((t) => t.id === id);
  if (todo) todo.title = newTitle;
  editingId.value = null;
}

// ❌ Delete
async function handleDelete(id: number) {
  await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
  todos.value = todos.value.filter((t) => t.id !== id);
}

// ✅ Toggle
async function handleToggle(id: number) {
  const todo = todos.value.find((t) => t.id === id);
  if (!todo) return;

  await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    completed: !todo.completed,
  });

  todo.completed = !todo.completed;
}

// ⏮ Pagination
function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}
function nextPage() {
  if (currentPage.value * todosPerPage < todos.value.length)
    currentPage.value++;
}
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 bg-white">
    <h1 class="text-2xl font-bold mb-4 text-center">Todo App</h1>

    <TodoForm @add="handleAdd" />

    <input
      v-model="search"
      placeholder="Search"
      class="border rounded p-2 w-full mb-4"
    />

    <ul class="space-y-2">
      <TodoItem
        v-for="todo in filtered"
        :key="todo.id"
        :todo="todo"
        :editing="editingId === todo.id"
        @edit="startEdit"
        @delete="handleDelete"
        @save="handleSave"
        @toggle="handleToggle"
      />
    </ul>

    <Pagination :page="currentPage" @prev="prevPage" @next="nextPage" />
  </div>
</template>