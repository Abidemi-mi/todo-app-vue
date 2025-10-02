<template>
  <div class="flex justify-between mt-6">
    <button :disabled="page === 1" @click="$emit('prev')" class="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Prev</button>
    <span>Page {{ page }}</span>
    <button @click="$emit('next')" class="px-3 py-1 bg-gray-200 rounded">Next</button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ page: number }>()
</script>
