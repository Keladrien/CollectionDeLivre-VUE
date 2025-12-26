import About from '@/composant/About.vue'
import Authentification from '@/composant/Authentification.vue'
import Collection from '@/composant/Collection.vue'
import CreateUser from '@/composant/CreateUser.vue'
import ErrorPage from '@/composant/ErrorPage.vue'
import Home from '@/composant/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/authentification',
      name: 'authentification',
      component: Authentification,
    },
    {
      path: '/collection',
      name: 'collection',
      component: Collection,
    },
    {
      path: '/createuser',
      name: 'createuser',
      component: CreateUser,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'error',
      component: ErrorPage,
    },
    {
      path: '/details/:id',
      name: 'details',
      component: About,
    },
  ],
})

export default router
