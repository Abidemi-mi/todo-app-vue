<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from "vue";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const props = defineProps<{
  todo: Todo;
  editing: boolean;
}>();

const emit = defineEmits<{
  (e: "edit", id: number): void;
  (e: "delete", id: number): void;
  (e: "save", id: number, title: string): void;
  (e: "toggle", id: number): void;
}>();

// local title for editing
const newTitle = ref(props.todo.title);

// reset newTitle if switching editing mode
watch(
  () => props.editing,
  (val) => {
    if (val) newTitle.value = props.todo.title;
  }
);

function handleSave() {
  if (newTitle.value.trim()) {
    emit("save", props.todo.id, newTitle.value.trim());
  }
}
</script>

<template>
  <li
    class="flex items-center justify-between border rounded p-2"
    :class="{ 'bg-green-100': todo.completed }"
  >
    <!-- Editing Mode -->
    <template v-if="editing">
      <input
        v-model="newTitle"
        class="border rounded p-1 flex-1 mr-2"
        @keyup.enter="handleSave"
      />
      <button @click="handleSave" class="bg-green-500 text-white px-2 rounded">
        Save
      </button>
    </template>

    <!-- Normal Mode -->
    <template v-else>
      <span
        @click="emit('toggle', todo.id)"
        :class="{ 'line-through text-gray-400': todo.completed }"
        class="flex-1 cursor-pointer"
      >
        {{ todo.title }}
      </span>

      <div class="space-x-2">
        <button
          @click="emit('edit', todo.id)"
          class="bg-yellow-500 text-white px-2 rounded"
        >
          Edit
        </button>
        <button
          @click="emit('delete', todo.id)"
          class="bg-red-500 text-white px-2 rounded"
        >
          Delete
        </button>
      </div>
    </template>
  </li>
</template>