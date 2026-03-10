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

type Pieza = {
  label: string
  src: string
  alt: string
  type: "pdf" | "image"
}

const piezas: Pieza[] = [
  {
    label: "articulo.pdf",
    src: "/imagenes/articulo.pdf",
    alt: "Artículo de periódico en PDF",
    type: "pdf" as const,
  },
  {
    label: "articulo.png",
    src: "/imagenes/articulo.png",
    alt: "Ilustración conceptual para un artículo de periódico",
    type: "image" as const,
  },
]

onMounted(() => {
  const image = new Image()
  image.src = "/imagenes/articulo.png"
  image.decode?.().catch(() => undefined)
})

const handleTriggerKey = (event: KeyboardEvent) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault()
    ;(event.currentTarget as HTMLElement | null)?.click()
  }
}
</script>

<template>
  <main class="min-h-svh bg-gradient-to-br from-[#DEEDFF] via-[#9EB3FF] to-[#FFBFEC] text-slate-900">
    <header class="grid place-items-center bg-transparent px-4 pb-4 pt-8 sm:pt-12">
      <div class="text-center">
        <h1 class="text-4xl font-semibold sm:text-6xl">Ilustración conceptual</h1>
        <p class="mt-2 text-base sm:text-lg">de un artículo de periódico</p>
      </div>
    </header>

    <section class="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-8 sm:pt-10">
      <div class="grid gap-4 sm:grid-cols-2 lg:gap-6">
        <Dialog v-for="pieza in piezas" :key="pieza.src">
          <DialogTrigger as-child>
            <div
              role="button"
              tabindex="0"
              class="group relative w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/60 bg-white/90 text-left shadow-[0_20px_60px_-35px_rgba(15,23,42,0.55)] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456AFF]"
              :aria-label="`Ampliar ${pieza.label}`"
              @keydown="handleTriggerKey"
            >
              <div class="aspect-[4/3] w-full bg-white">
                <iframe
                  v-if="pieza.type === 'pdf'"
                  :src="`${pieza.src}#view=FitH`"
                  :title="pieza.label"
                  class="pointer-events-none block h-full w-full border-0"
                  loading="lazy"
                />
                <img
                  v-else
                  :src="pieza.src"
                  :alt="pieza.alt"
                  class="block h-full w-full object-contain"
                >
              </div>
              <span
                v-if="pieza.type === 'pdf'"
                class="absolute right-3 top-3 rounded-full bg-[#FFFCCE] px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[#1B22A6]"
              >
                PDF
              </span>
            </div>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay
              class="fixed inset-0 z-[70] bg-black/60 data-[state=open]:animate-in data-[state=open]:fade-in"
            />
            <DialogContent
              class="fixed inset-0 z-[80] flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in"
            >
              <div class="relative w-[min(94vw,1020px)] max-h-[92svh] rounded-xl border border-slate-200 bg-white p-3 shadow-2xl">
                <iframe
                  v-if="pieza.type === 'pdf'"
                  :src="pieza.src"
                  :title="pieza.label"
                  class="block h-[calc(92svh-5rem)] w-full border-0"
                />
                <div v-if="pieza.type === 'pdf'" class="mt-3 flex justify-center">
                  <a
                    :href="pieza.src"
                    target="_blank"
                    rel="noreferrer"
                    class="rounded-full bg-[#FFFCCE] px-4 py-2 text-sm font-semibold text-[#1B22A6]"
                  >
                    Abrir PDF en una pestaña nueva
                  </a>
                </div>
                <img
                  v-else
                  :src="pieza.src"
                  :alt="pieza.alt"
                  class="block w-full max-h-[calc(92svh-2rem)] rounded-lg object-contain"
                >
                <DialogClose
                  class="absolute right-2 top-2 h-8 w-8 rounded-full border border-slate-200 bg-white text-slate-900"
                  aria-label="Cerrar imagen"
                >
                  ✕
                </DialogClose>
              </div>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </div>

      <article class="mt-10 rounded-2xl border border-white/70 bg-[#DEEDFF] p-5 text-base leading-relaxed text-slate-800 shadow-xl sm:p-6">
        <p class="m-0">
          En este trabajo que se realizó para la asignatura de ilustración se pidió que
          elaboráramos una ilustración conceptual para un artículo del periódico. La técnica para
          hacerlo era libre y yo utilicé los lápices de colores.
        </p>
      </article>
    </section>
  </main>
</template>
