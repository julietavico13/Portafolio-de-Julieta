<script setup lang="ts">
import { computed, ref } from "vue"
import { ChevronLeft, ChevronRight } from "lucide-vue-next"
import { Button } from "@/components/ui/button"

const comics = ["/imagenes/comic1.png", "/imagenes/comic2.png"]
const slideCount = comics.length
const currentIndex = ref(slideCount > 1 ? 1 : 0)
const isTransitionEnabled = ref(true)

const displayComics = computed(() => {
  if (slideCount <= 1) return comics
  return [comics[slideCount - 1], ...comics, comics[0]]
})

const trackStyle = computed(() => ({
  transform: `translateX(-${currentIndex.value * 100}%)`,
  transition: isTransitionEnabled.value ? "transform 300ms ease-out" : "none",
}))

const prev = () => {
  if (slideCount < 2) return
  isTransitionEnabled.value = true
  currentIndex.value -= 1
}

const next = () => {
  if (slideCount < 2) return
  isTransitionEnabled.value = true
  currentIndex.value += 1
}

const normalizeAfterLoop = () => {
  if (slideCount < 2) return

  if (currentIndex.value === slideCount + 1) {
    isTransitionEnabled.value = false
    currentIndex.value = 1
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        isTransitionEnabled.value = true
      })
    })
    return
  }

  if (currentIndex.value === 0) {
    isTransitionEnabled.value = false
    currentIndex.value = slideCount
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        isTransitionEnabled.value = true
      })
    })
  }
}
</script>

<template>
  <main class="min-h-svh bg-linear-to-br from-[#DEEDFF] via-[#2D3DD6] to-[#FFBFEC] text-slate-900">
    <header class="grid place-items-center bg-transparent px-4 pb-4 pt-8 sm:pt-12">
      <div class="text-center">
        <h1 class="text-4xl font-semibold sm:text-6xl">Cómic</h1>
        <p class="mt-2 text-base sm:text-lg">sobre una anécdota propia</p>
      </div>
    </header>

    <section class="mx-auto w-full max-w-225 px-4 pb-16 pt-2 sm:pt-4">
      <div class="relative mt-4 w-full sm:mt-6">
        <div class="overflow-hidden">
          <div
            class="flex transition-transform duration-300 ease-out"
            :style="trackStyle"
            @transitionend="normalizeAfterLoop"
          >
            <div
              v-for="(comic, index) in displayComics"
              :key="`${comic}-${index}`"
              class="min-w-0 flex-[0_0_100%] p-4"
            >
              <div class="overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.55)] backdrop-blur-sm">
                <img class="block h-auto w-full" :src="comic" alt="Cómic de Julieta Vico">
              </div>
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          class="absolute left-2 top-1/2 -translate-y-1/2"
          @click="prev"
        >
          <ChevronLeft class="size-4" />
          <span class="sr-only">Anterior</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon"
          class="absolute right-2 top-1/2 -translate-y-1/2"
          @click="next"
        >
          <ChevronRight class="size-4" />
          <span class="sr-only">Siguiente</span>
        </Button>
      </div>

      <article class="mt-10 rounded-2xl border border-white/70 bg-[#DEEDFF] p-5 text-base leading-relaxed text-slate-800 shadow-xl sm:mt-16 sm:p-6">
        <p>
          Para la asignatura de ilustración se nos pidió relatar una pequeña historia en forma de
          cómic. Debía tratar sobre una anécdota propia. ¡Yo le añadí un poco de fantasía a la mía!
        </p>
      </article>
    </section>
  </main>
</template>
