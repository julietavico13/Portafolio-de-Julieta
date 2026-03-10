<script lang="ts" setup>
import { Instagram, Mail } from "lucide-vue-next"
import { onBeforeUnmount, ref } from "vue"
import { RouterLink } from "vue-router"
import { useContactForm } from "@/composables/useContactForm"
import { useProjects } from "@/composables/useProjects"

const botones = [
  { id: "3", texto: "Proyecto 3", clase: "postit-1", ruta: "/proyectos/3" },
  { id: null, texto: "Sobre mí", clase: "postit-2", ruta: "/sobre-mi" },
  { id: "1", texto: "Proyecto 1", clase: "postit-3", ruta: "/proyectos/1" },
  { id: "5", texto: "Proyecto 5", clase: "postit-4", ruta: "/proyectos/5" },
  { id: "2", texto: "Proyecto 2", clase: "postit-5", ruta: "/proyectos/2" },
  { id: "4", texto: "Proyecto 4", clase: "postit-6", ruta: "/proyectos/4" },
]

const { featured } = useProjects()
const { nombre, apellidos, mensaje, enviar } = useContactForm({
  email: "julietavico06@gmail.com",
})

const activeProject = ref<string | null>(null)
let highlightTimeout: number | undefined

const llevarArriba = (projectId: string) => {
  activeProject.value = projectId
  window.scrollTo({ top: 0, behavior: "smooth" })

  if (highlightTimeout) {
    window.clearTimeout(highlightTimeout)
  }

  highlightTimeout = window.setTimeout(() => {
    activeProject.value = null
  }, 1800)
}

onBeforeUnmount(() => {
  if (highlightTimeout) {
    window.clearTimeout(highlightTimeout)
  }
})
</script>

<template>
  <main class="home-page">
    <section class="landing">
      <header class="portfolio-header">
        <a
          href="https://instagram.com/julieta133ob1"
          target="_blank"
          rel="noreferrer"
          class="hero-instagram"
        >
          <Instagram class="hero-instagram-icon" />
          <span>@julieta133ob1</span>
        </a>

        <h1 class="hero-sign">
          <span class="hero-bracket">[</span>
          <span class="hero-name">
            <span class="title-top">Portafolio de</span>
            <span class="title-bottom">Julieta Vico</span>
          </span>
          <span class="hero-bracket">]</span>
        </h1>
      </header>

      <nav class="landing-postits" aria-label="Secciones del portafolio">
        <RouterLink
          v-for="boton in botones"
          :key="boton.texto"
          :to="boton.ruta"
          :class="[
            'postit',
            boton.clase,
            { 'postit-highlight': boton.id !== null && boton.id === activeProject },
          ]"
        >
          {{ boton.texto }}
        </RouterLink>
      </nav>
    </section>

    <section class="bg-gradient-to-b from-[#1B22A6] via-[#456AFF] to-[#9EB3FF] px-4 py-10 sm:py-14" aria-label="Selección de trabajos">
      <div class="mx-auto w-full max-w-6xl">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#DEEDFF]">
              Portafolio
            </p>
            <h2 class="mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Selección de trabajos
            </h2>
          </div>
          <RouterLink
            to="/proyectos"
            class="inline-flex items-center justify-center rounded-full bg-[#FFFCCE] px-4 py-2 text-sm font-semibold text-[#1B22A6] shadow-sm transition hover:bg-[#FFBFEC]"
          >
            Ver todos
          </RouterLink>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="project in featured"
            :key="project.id"
            class="group flex h-full flex-col gap-3 rounded-2xl border border-white/50 bg-white/90 p-5 text-left shadow-lg transition hover:-translate-y-1 hover:border-white hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RouterLink
              :to="project.route"
              class="flex flex-col gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-full bg-[#FFBFEC] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[#1B22A6]"
                >
                  {{ tag }}
                </span>
              </div>
              <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#456AFF]">
                Proyecto {{ project.id }}
              </p>
              <h3 class="text-lg font-semibold text-slate-900 group-hover:text-slate-950">
                {{ project.title }}
              </h3>
              <p class="text-sm text-slate-600">
                {{ project.summary }}
              </p>
            </RouterLink>
            <button
              type="button"
              class="mt-auto w-fit rounded-full bg-[#FFFCCE] px-4 py-2 text-sm font-semibold text-[#1B22A6] shadow-sm transition hover:bg-[#FFBFEC]"
              @click="llevarArriba(project.id)"
            >
              Ver proyecto
            </button>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-gradient-to-b from-[#9EB3FF] via-[#DEEDFF] to-[#FFBFEC] px-4 py-10 sm:py-14" aria-label="Formulario de contacto">
      <div class="mx-auto w-full max-w-3xl">
        <h2 class="text-center text-2xl font-semibold text-[#1B22A6] sm:text-3xl">
          Contacta conmigo
        </h2>

        <form
          class="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
          @submit.prevent="enviar"
        >
          <div class="grid gap-2">
            <label for="nomen" class="text-sm font-semibold text-slate-800">Nombre</label>
            <input
              id="nomen"
              v-model="nombre"
              type="text"
              required
              class="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456AFF]"
            >
          </div>

          <div class="grid gap-2">
            <label for="cognomen" class="text-sm font-semibold text-slate-800">Apellidos</label>
            <input
              id="cognomen"
              v-model="apellidos"
              type="text"
              required
              class="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456AFF]"
            >
          </div>

          <div class="grid gap-2">
            <label for="mensaje" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
              Mensaje
              <Mail class="h-4 w-4" />
            </label>
            <textarea
              id="mensaje"
              v-model="mensaje"
              rows="6"
              required
              class="min-h-[8rem] w-full resize-y rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456AFF]"
            />
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-[#FFFCCE] py-2.5 text-base font-semibold text-[#1B22A6] transition hover:bg-[#FFBFEC]"
          >
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  background: #1b22a6;
}

.landing {
  position: relative;
  min-height: 100svh;
  padding: clamp(1rem, 2.4vw, 1.8rem);
  background:
    linear-gradient(
      to bottom,
      #deedff 0%,
      #deedff 54%,
      #c9d7ff 54%,
      #c9d7ff 61%,
      #9eb3ff 61%,
      #9eb3ff 68%,
      #6f8dff 68%,
      #6f8dff 75%,
      #456aff 75%,
      #456aff 82%,
      #2d3dd6 82%,
      #2d3dd6 89%,
      #1b22a6 89%,
      #1b22a6 100%
    );
  overflow: hidden;
}

.landing::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 54%;
  height: 7%;
  z-index: 2;
  background: #c9d7ff;
}

.landing::after {
  content: "";
  position: absolute;
  top: 49.2%;
  left: clamp(0.3rem, 4vw, 3rem);
  width: clamp(14rem, 36vw, 28rem);
  height: clamp(4rem, 10vw, 6.8rem);
  z-index: 3;
  background: #c9d7ff;
  border-top-left-radius: 1.2rem;
  border-top-right-radius: 1.2rem;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  box-shadow: none;
}

.portfolio-header {
  margin-top: clamp(2.8rem, 8vw, 6.2rem);
  position: relative;
  z-index: 4;
  width: 100%;
  display: grid;
  place-items: center;
}

.hero-instagram {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: clamp(0.7rem, 1.4vw, 1.1rem);
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: #ffbfec66;
  color: #1b22a6;
  font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
  font-size: clamp(0.88rem, 1.3vw, 1.08rem);
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.hero-instagram-icon {
  width: 1.05rem;
  height: 1.05rem;
}

.hero-instagram:hover {
  transform: translateY(-0.25rem);
  box-shadow:
    0 0.8rem 1.6rem rgba(27, 34, 166, 0.2),
    0 0 1.2rem rgba(255, 191, 236, 0.35);
}

.hero-sign {
  margin: 0;
  display: inline-flex;
  align-items: stretch;
  gap: clamp(0.8rem, 2vw, 1.6rem);
  color: #fffcce;
}

.hero-name {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: "Sora", "Segoe UI", sans-serif;
  font-size: clamp(3.2rem, 9vw, 6.2rem);
  line-height: 0.9;
  gap: clamp(0.2rem, 0.8vw, 0.6rem);
  color: #1b22a6;
  text-align: center;
}

.title-top,
.title-bottom {
  white-space: nowrap;
  align-self: center;
}

.hero-bracket {
  display: flex;
  align-items: center;
  font-size: clamp(7.4rem, 14vw, 11.5rem);
  line-height: 0.9;
  font-family: "Sora", "Segoe UI", sans-serif;
  font-weight: 600;
  font-weight: 700;
  color: #fffcce;
}

.landing-postits {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
}

.postit {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #456aff;
  border-radius: 0.15rem;
  padding: 0.62rem 1.15rem;
  background: #fffcce;
  color: #1b22a6;
  font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
  font-size: clamp(1.02rem, 1.45vw, 1.4rem);
  font-weight: 600;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  transform: translate(-50%, -100%);
  box-shadow: none;
  transition: transform 0.18s ease;
  pointer-events: auto;
}

.postit:hover {
  transform: translate(-50%, -108%);
  box-shadow:
    0 0.8rem 1.6rem rgba(27, 34, 166, 0.25),
    0 0 1.2rem rgba(255, 191, 236, 0.35);
}

.postit-highlight {
  z-index: 6;
  transform: translate(-50%, -104%) scale(1.02);
  box-shadow:
    0 0 0 0.35rem rgba(255, 252, 206, 0.7),
    0 0.8rem 1.6rem rgba(27, 34, 166, 0.35),
    0 0 1.6rem rgba(255, 191, 236, 0.75);
  animation: postit-pulse 1.2s ease-in-out infinite;
}

.postit:focus-visible {
  outline: 2px solid #456aff;
  outline-offset: 2px;
  border-radius: 0.15rem;
}

.postit-1 {
  left: 54%;
  top: 68%;
}

.postit-2 {
  left: 21%;
  top: 61%;
}

.postit-3 {
  left: 23%;
  top: 82%;
}

.postit-4 {
  left: 83%;
  top: 61%;
}

.postit-5 {
  left: 40%;
  top: 75%;
}

.postit-6 {
  left: 75%;
  top: 89%;
}

@media (max-width: 900px) {
  .hero-name {
    font-size: clamp(2.6rem, 12vw, 4.6rem);
  }

  .hero-bracket {
    font-size: clamp(5.9rem, 17vw, 8.7rem);
  }

  .postit {
    font-size: clamp(0.9rem, 2.4vw, 1.25rem);
    padding: 0.5rem 0.9rem;
  }

  .postit-1 {
    left: 51%;
    top: 68%;
  }

  .postit-2 {
    left: 23%;
    top: 61%;
  }

  .postit-3 {
    left: 24%;
    top: 82%;
  }

  .postit-4 {
    left: 82%;
    top: 61%;
  }

  .postit-5 {
    left: 44%;
    top: 75%;
  }

  .postit-6 {
    left: 74%;
    top: 89%;
  }
}

@media (max-width: 640px) {
  .landing {
    min-height: 100svh;
    padding: 1rem 0.9rem 1.4rem;
  }

  .landing::after {
    left: clamp(0.2rem, 2vw, 0.8rem);
    width: clamp(11rem, 52vw, 16rem);
    height: clamp(3.2rem, 14vw, 4.8rem);
  }

  .portfolio-header {
    margin-top: 2.2rem;
  }

  .hero-instagram {
    font-size: 0.84rem;
    padding: 0.3rem 0.58rem;
  }

  .landing-postits {
    position: absolute;
    inset: 0;
    margin-top: 0;
    display: block;
    padding: 0;
  }

  .postit {
    position: absolute;
    transform: translate(-50%, -100%);
    width: auto;
    min-height: 0;
    font-size: clamp(0.88rem, 3.9vw, 1.08rem);
    padding: 0.42rem 0.72rem;
  }

.postit:hover {
    transform: translate(-50%, -108%);
  }

  .postit-1 {
    left: 50%;
    top: 68%;
  }

  .postit-2 {
    left: 24%;
    top: 61%;
  }

  .postit-3 {
    left: 24%;
    top: 82%;
  }

  .postit-4 {
    left: 80%;
    top: 61%;
  }

  .postit-5 {
    left: 45%;
    top: 75%;
  }

  .postit-6 {
    left: 74%;
    top: 89%;
  }
}

@keyframes postit-pulse {
  0%,
  100% {
    box-shadow:
      0 0 0 0.35rem rgba(255, 252, 206, 0.65),
      0 0.7rem 1.4rem rgba(27, 34, 166, 0.3),
      0 0 1.2rem rgba(255, 191, 236, 0.6);
  }
  50% {
    box-shadow:
      0 0 0 0.55rem rgba(255, 252, 206, 0.85),
      0 1rem 1.8rem rgba(27, 34, 166, 0.45),
      0 0 2rem rgba(255, 191, 236, 0.85);
  }
}
</style>
