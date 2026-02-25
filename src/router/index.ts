import Home from "@/pages/home/Home.vue";
import SobreMi from "@/pages/about/SobreMi.vue";
import { createRouter, createWebHashHistory } from "vue-router";



export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/sobre-mi',
      name: 'sobre-mi',
      component: SobreMi
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})
