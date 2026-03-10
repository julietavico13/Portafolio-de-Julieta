import Home from "@/pages/home/Home.vue";
import SobreMi from "@/pages/about/SobreMi.vue";
import ProyectosLayout from "@/pages/projects/ProyectosLayout.vue";
import ProyectosIndex from "@/pages/projects/ProyectosIndex.vue";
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
      path: '/proyectos',
      component: ProyectosLayout,
      children: [
        {
          path: '',
          name: 'proyectos',
          component: ProyectosIndex
        },
        {
          path: '1',
          name: 'proyecto-1',
          component: ProyectoUno
        },
        {
          path: '2',
          name: 'proyecto-2',
          component: ProyectoDos
        },
        {
          path: '3',
          name: 'proyecto-3',
          component: ProyectoTres
        },
        {
          path: '4',
          name: 'proyecto-4',
          component: ProyectoCuatro
        },
        {
          path: '5',
          name: 'proyecto-5',
          component: ProyectoCinco
        },
      ]
    },
    {
      path: '/proyecto-1',
      redirect: '/proyectos/1'
    },
    {
      path: '/proyecto-2',
      redirect: '/proyectos/2'
    },
    {
      path: '/proyecto-3',
      redirect: '/proyectos/3'
    },
    {
      path: '/proyecto-4',
      redirect: '/proyectos/4'
    },
    {
      path: '/proyecto-5',
      redirect: '/proyectos/5'
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})
