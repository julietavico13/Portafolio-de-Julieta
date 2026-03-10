import { computed, ref } from "vue"

export type ProjectItem = {
  id: string
  title: string
  route: string
  summary: string
  tags: string[]
}

const items = ref<ProjectItem[]>([
  {
    id: "1",
    title: "Cómic",
    route: "/proyectos/1",
    summary: "Narrativa ilustrada basada en una anécdota personal.",
    tags: ["Ilustración", "Narrativa"],
  },
  {
    id: "2",
    title: "Tipografía",
    route: "/proyectos/2",
    summary: "Tipografía inspirada en la obra de Jean-Michel Basquiat.",
    tags: ["Tipografía", "Ilustración"],
  },
  {
    id: "3",
    title: "Carteles",
    route: "/proyectos/3",
    summary: "Serie de carteles gráficos sobre el concepto de la gula.",
    tags: ["Diseño", "Cartelería"],
  },
  {
    id: "4",
    title: "Fotografía",
    route: "/proyectos/4",
    summary: "Serie fotográfica inspirada en el estilo de Martin Parr.",
    tags: ["Fotografía", "Imagen"],
  },
  {
    id: "5",
    title: "Ilustración conceptual",
    route: "/proyectos/5",
    summary: "Ilustración conceptual para un artículo de periódico.",
    tags: ["Ilustración", "Editorial"],
  },
])

const featured = computed(() => items.value.slice(0, 5))

export const useProjects = () => {
  return {
    projects: items,
    featured,
  }
}
