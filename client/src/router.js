import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import SignAndLogIn from './views/SignAndLogIn.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/Login',
    name: 'Login',
    component: SignAndLogIn
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
