import { createApp } from 'vue'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import App  from './App.vue'
import { router } from './router'
import './index.css'

const app = createApp(App)
const queryClient = new QueryClient()

app.use(router)
app.use(VueQueryPlugin, { queryClient })
app.use(createPinia())
app.mount('#app')
