import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import App from './App.vue'
import './main.css'

const app = createApp(App)

app.use(autoAnimatePlugin)

app.use(createPinia())

app.mount('#app')
