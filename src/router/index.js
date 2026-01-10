import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HolaMundo from '@/views/HolaMundo.vue'
import PokemonView from '@/views/PokemonView.vue'
import PreguntaView from '@/views/PreguntaView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/hola',
    name: 'hola',
    component: HolaMundo
  },
  {
    path: '/pregunta',
    name: 'pregunta',
    component: PreguntaView
  },
  

  {
    path: '/pokemon',
    name: 'pokemon',
        component: () => import( '../views/PokemonView.vue')


  },
  {
    //carga peresoza, lazy loading, es algo esporadico

    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
