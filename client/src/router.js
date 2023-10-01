import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import LogIn from './components/LogIn.vue'

const routes = [
  {
    path: '/Login',
    name: 'LogIn',
    component: LogIn
  },
  {
    path: '/',
    name: 'Home',
    component: Home
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
