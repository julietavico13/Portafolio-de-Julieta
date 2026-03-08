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
  <section class="comic-page">
    <h1>Cómic</h1>

    <div class="comic-carousel">
      <div class="comic-viewport">
        <div class="comic-track" :style="trackStyle" @transitionend="normalizeAfterLoop">
          <div v-for="(comic, index) in displayComics" :key="`${comic}-${index}`" class="comic-slide">
            <div class="comic-card">
              <img class="comic-image" :src="comic" alt="Cómic de Julieta Vico">
            </div>
          </div>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        size="icon"
        class="comic-nav comic-nav-prev"
        @click="prev"
      >
        <ChevronLeft class="size-4" />
        <span class="sr-only">Anterior</span>
      </Button>

      <Button
        type="button"
        variant="outline"
        size="icon"
        class="comic-nav comic-nav-next"
        @click="next"
      >
        <ChevronRight class="size-4" />
        <span class="sr-only">Siguiente</span>
      </Button>
    </div>

    <article class="project-note">
      <p>
        Para la asignatura de ilustración se nos pidió relatar una pequeña historia en forma de
        cómic. Debía tratar sobre una anécdota propia. ¡Yo le añadí un poco de fantasía a la mía!
      </p>
    </article>
  </section>
</template>

<style scoped>
.comic-page {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(1.2rem, 4vw, 2.2rem) 1rem;
  background: #27a687;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
  color: #111827;
}

.comic-carousel {
  position: relative;
  width: min(92vw, 900px);
  margin-top: clamp(1rem, 2.5vw, 1.6rem);
}

.comic-viewport {
  overflow: hidden;
}

.comic-track {
  display: flex;
  transition: transform 300ms ease-out;
}

.comic-slide {
  min-width: 0;
  flex: 0 0 100%;
  box-sizing: border-box;
  padding: 0.9rem;
}

.comic-card {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 26px #0000001a;
}

.comic-image {
  display: block;
  width: 100%;
  height: auto;
}

.comic-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.comic-nav-prev {
  left: 0.5rem;
}

.comic-nav-next {
  right: 0.5rem;
}

.project-note {
  width: min(92vw, 900px);
  margin-top: clamp(3rem, 8vw, 5rem);
  padding: clamp(1rem, 2.5vw, 1.4rem);
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  background: #c9ece3;
  box-shadow: 0 10px 26px #0000001a;
  font-size: clamp(0.98rem, 1.7vw, 1.08rem);
  line-height: 1.6;
}

.project-note p {
  margin: 0;
}
</style>
