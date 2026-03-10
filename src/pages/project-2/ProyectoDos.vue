<script setup lang="ts">
import { onMounted } from "vue"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const letras = [
  {
    label: 'Letra "O"',
    src: "/imagenes/basquiat1.jpg",
    alt: 'Detalle de la letra "O"',
    width: 1020,
    height: 1020,
  },
  {
    label: 'Letra "i"',
    src: "/imagenes/basquiat2.jpg",
    alt: 'Detalle de la letra "i"',
    width: 1020,
    height: 1020,
  },
  {
    label: 'Letra "x"',
    src: "/imagenes/basquiat3.jpg",
    alt: 'Detalle de la letra "x"',
    width: 1020,
    height: 1020,
  },
]

onMounted(() => {
  for (const letra of letras) {
    const image = new Image()
    image.src = letra.src
    image.decode?.().catch(() => undefined)
  }
})
</script>

<template>
  <main class="min-h-svh bg-gradient-to-br from-[#DEEDFF] via-[#456AFF] to-[#FFBFEC] text-slate-900">
    <header class="grid place-items-center bg-transparent px-4 pb-4 pt-8 sm:pt-12">
      <div class="text-center">
        <h1 class="text-4xl font-semibold sm:text-6xl">Tipografía</h1>
        <p class="mt-2 text-base sm:text-lg">inspirada en Jean-Michel Basquiat</p>
      </div>
    </header>

    <section class="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-8 sm:pt-10">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Dialog v-for="letra in letras" :key="letra.src">
          <DialogTrigger as-child>
            <button
              type="button"
              class="group w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/60 bg-white/90 text-left shadow-[0_20px_60px_-35px_rgba(15,23,42,0.55)] backdrop-blur-sm"
              :aria-label="`Ampliar ${letra.label}`"
            >
              <img :src="letra.src" :alt="letra.alt" :width="letra.width" :height="letra.height">
              <div class="p-4">
                <h3 class="text-xl font-semibold text-slate-900">{{ letra.label }}</h3>
              </div>
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay
              class="fixed inset-0 z-[70] bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in"
            />
            <DialogContent
              class="fixed left-1/2 top-1/2 z-[80] w-[min(94vw,1020px)] max-h-[92svh] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95"
            >
              <DialogTitle class="mb-2 text-base font-semibold text-slate-900">
                {{ letra.label }}
              </DialogTitle>
              <img
                :src="letra.src"
                :alt="letra.alt"
                :width="letra.width"
                :height="letra.height"
                class="block w-full max-h-[calc(92svh-4.5rem)] rounded-lg object-contain"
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
          Este trabajo lo hice para la asignatura de tipografía. La tarea consistía en crear una
          tipografía para
          <a
            href="https://www.instagram.com/36daysoftype/"
            target="_blank"
            rel="noreferrer"
            class="font-semibold underline underline-offset-2 text-slate-900"
          >
            @36daysoftype
          </a>.
          Esta debía de ser realizada con técnica libre y aplicarla en tres letras distintas del
          abecedario.
        </p>
        <p class="mt-3">
          Para ello, pensé en inspirarme en la obra de Basquiat, un artista neoyorquino reconocido
          por su estilo de arte urbano, además de usar el óleo como técnica en muchas de sus obras.
          Es por eso que yo elegí este material para pintar mis letras.
        </p>
      </article>
    </section>
  </main>
</template>
