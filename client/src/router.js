import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import SignAndLogIn from './views/SignAndLogIn.vue'
import FavoriteRecipes from './views/FavoriteRecipes.vue'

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
  },
  {
    path: '/favorites',
    name: 'FavoriteRecipes',
    component: FavoriteRecipes
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
