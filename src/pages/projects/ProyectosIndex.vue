<script setup lang="ts">
import { RouterLink } from "vue-router"
import { useProjects } from "@/composables/useProjects"

const { projects } = useProjects()
</script>

<template>
  <section class="min-h-svh bg-gradient-to-b from-[#1B22A6] via-[#456AFF] to-[#9EB3FF] px-4 py-10 sm:py-14">
    <div class="mx-auto w-full max-w-6xl">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#DEEDFF]">
            Portafolio
          </p>
          <h1 class="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Selección de trabajos
          </h1>
          <p class="mt-3 max-w-2xl text-sm text-[#DEEDFF]/90 sm:text-base">
            Proyectos realizados durante el grado y trabajos creativos personales.
          </p>
        </div>
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-white"
        >
          Volver a inicio
        </RouterLink>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="project in projects"
          :key="project.id"
          :to="project.route"
          class="group flex h-full flex-col gap-3 rounded-2xl border border-white/50 bg-white/90 p-5 text-left shadow-[0_18px_55px_-35px_rgba(15,23,42,0.5)] transition hover:-translate-y-1 hover:border-white hover:bg-white"
        >
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-full bg-[#DEEDFF] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[#1B22A6]"
            >
              {{ tag }}
            </span>
          </div>
          <h2 class="text-lg font-semibold text-slate-900 group-hover:text-slate-950">
            {{ project.title }}
          </h2>
          <p class="text-sm text-slate-600">
            {{ project.summary }}
          </p>
          <span class="mt-auto text-sm font-semibold text-[#1B22A6] group-hover:text-[#456AFF]">
            Ver proyecto
          </span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
