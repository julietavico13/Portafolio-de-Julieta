import Home from "@/pages/home/Home.vue";
import SobreMi from "@/pages/about/SobreMi.vue";
import ProyectoUno from "@/pages/project-1/ProyectoUno.vue";
import ProyectoDos from "@/pages/project-2/ProyectoDos.vue";
import ProyectoTres from "@/pages/project-3/ProyectoTres.vue";
import ProyectoCuatro from "@/pages/project-4/ProyectoCuatro.vue";
import ProyectoCinco from "@/pages/home/project-5/ProyectoCinco.vue";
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
      path: '/proyecto-1',
      name: 'proyecto-1',
      component: ProyectoUno
    },
    {
      path: '/proyecto-2',
      name: 'proyecto-2',
      component: ProyectoDos
    },
    {
      path: '/proyecto-3',
      name: 'proyecto-3',
      component: ProyectoTres
    },
    {
      path: '/proyecto-4',
      name: 'proyecto-4',
      component: ProyectoCuatro
    },
    {
      path: '/proyecto-5',
      name: 'proyecto-5',
      component: ProyectoCinco
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})
