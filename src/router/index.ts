import { createRouter, createWebHistory } from 'vue-router'
import TodoPage from '@/pages/TodoPage.vue'
import TodoDetailPage from '@/pages/TodoDetailPage.vue'

const routes = [
  { path: '/', redirect: '/todo' },
  { path: '/todo', component: TodoPage },
  { path: '/todo/:id', component: TodoDetailPage, props: true }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
