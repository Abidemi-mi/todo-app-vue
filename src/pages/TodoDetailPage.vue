<template>
  <TodoDetail :id="params.id" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import TodoDetail from '@/components/TodoDetail.vue'
const route = useRoute()
const params = route.params as { id: string }
</script>
