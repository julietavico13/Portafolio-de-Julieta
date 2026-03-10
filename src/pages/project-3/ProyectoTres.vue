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

const carteles = [
  { label: "Cartel fotográfico", src: "/imagenes/gula1.png", alt: "Cartel gula 1", width: 721, height: 1020 },
  { label: "Cartel con textura", src: "/imagenes/gula2.png", alt: "Cartel gula 2", width: 721, height: 1020 },
  { label: "Cartel geométrico", src: "/imagenes/gula3.png", alt: "Cartel gula 3", width: 720, height: 1020 },
]

onMounted(() => {
  for (const cartel of carteles) {
    const image = new Image()
    image.src = cartel.src
    image.decode?.().catch(() => undefined)
  }
})
</script>

<template>
  <main class="min-h-svh bg-gradient-to-br from-[#DEEDFF] via-[#6F8DFF] to-[#FFBFEC] text-slate-900">
    <header class="grid place-items-center bg-transparent px-4 pb-4 pt-8 sm:pt-12">
      <div class="text-center">
        <h1 class="text-4xl font-semibold sm:text-6xl">Carteles</h1>
        <p class="mt-2 text-base sm:text-lg">
          para una obra de teatro sobre los siete pecados capitales
        </p>
      </div>
    </header>

    <section class="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-8 sm:pt-10">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Dialog v-for="cartel in carteles" :key="cartel.src">
          <DialogTrigger as-child>
            <button
              type="button"
              class="group w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/60 bg-white/90 text-left shadow-[0_20px_60px_-35px_rgba(15,23,42,0.55)] backdrop-blur-sm"
              :aria-label="`Ampliar ${cartel.label}`"
            >
              <img :src="cartel.src" :alt="cartel.alt" :width="cartel.width" :height="cartel.height">
              <div class="p-4">
                <h3 class="text-xl font-semibold text-slate-900">{{ cartel.label }}</h3>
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
                {{ cartel.label }}
              </DialogTitle>
              <img
                :src="cartel.src"
                :alt="cartel.alt"
                :width="cartel.width"
                :height="cartel.height"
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
          En este proyecto nos pidieron realizar tres carteles distintos para una obra de teatro
          sobre los siete pecados capitales. Se sortearon los pecados y a mi compañera Jade Ruiz y
          a mí nos tocó la gula.
        </p>
        <p class="mt-3">
          La tarea requería que uno de los carteles tuviera una fotografía tomada por nosotras,
          otro con textura (con una fotografía también hecha por nosotras), y otro usando
          únicamente figuras geométricas.
        </p>
      </article>
    </section>
  </main>
</template>
