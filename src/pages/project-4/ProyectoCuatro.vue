<script setup lang="ts">
import { onMounted } from "vue"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTrigger,
} from "@/components/ui/dialog"

const ordenFotos = [6, 2, 3, 4, 5, 7, 10, 8, 9, 1]

const fotos = ordenFotos.map((number) => {
  return {
    src: `/imagenes/martinparr${number}.png`,
    alt: `Fotografía ${number}`,
  }
})

onMounted(() => {
  for (const foto of fotos) {
    const image = new Image()
    image.src = foto.src
    image.decode?.().catch(() => undefined)
  }
})
</script>

<template>
  <main class="min-h-svh bg-linear-to-br from-[#DEEDFF] via-[#1B22A6] to-[#456AFF] text-slate-900">
    <header class="grid place-items-center bg-transparent px-4 pb-4 pt-8 sm:pt-12">
      <div class="text-center">
        <h1 class="text-4xl font-semibold sm:text-6xl">Fotografía</h1>
        <p class="mt-2 text-base sm:text-lg">trabajo inspirado en Martin Parr</p>
      </div>
    </header>

    <section class="mx-auto w-full max-w-300 px-4 pb-16 pt-8 sm:pt-10">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Dialog v-for="foto in fotos" :key="foto.src">
          <DialogTrigger as-child>
            <button
              type="button"
              class="group w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/60 bg-white/90 text-left shadow-[0_20px_60px_-35px_rgba(15,23,42,0.55)] backdrop-blur-sm"
              aria-label="Ampliar fotografía"
            >
              <img :src="foto.src" :alt="foto.alt">
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay
              class="fixed inset-0 z-70 bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in"
            />
            <DialogContent
              class="fixed left-1/2 top-1/2 z-80 w-[min(94vw,1020px)] max-h-[92svh] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95"
            >
              <img
                :src="foto.src"
                :alt="foto.alt"
                class="block w-full max-h-[calc(92svh-2rem)] rounded-lg object-contain"
              >
              <DialogClose
                class="absolute right-2 top-2 h-8 w-8 rounded-full border border-slate-200 bg-white text-slate-900"
                aria-label="Cerrar imagen"
              >
                ✕
              </DialogClose>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </div>

      <article class="mt-10 rounded-2xl border border-white/70 bg-[#DEEDFF] p-5 text-base leading-relaxed text-slate-800 shadow-xl sm:p-6">
        <p class="m-0">
          Para la asignatura de imagen digital nos pidieron hacer una serie de fotos al estilo del
          famoso fotógrafo británico Martin Parr, conocido por su punto de vista satírico. Es así
          como mis compañeros Pablo Armario, Julia García, Julia Mena, Inés Pérez y yo nos pusimos
          manos a la obra. ¡Este fue el resultado!
        </p>
      </article>
    </section>
  </main>
</template>
