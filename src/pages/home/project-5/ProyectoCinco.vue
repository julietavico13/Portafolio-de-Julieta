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

const piezas = [
  {
    label: "articulo.pdf",
    src: "/imagenes/articulo.pdf",
    alt: "Artículo de periódico en PDF",
    type: "pdf" as const,
  },
  {
    label: "articulo.jpg",
    src: "/imagenes/articulo.jpg",
    alt: "Ilustración conceptual para un artículo de periódico",
    type: "image" as const,
  },
]

onMounted(() => {
  const image = new Image()
  image.src = "/imagenes/articulo.jpg"
  image.decode?.().catch(() => undefined)
})
</script>

<template>
  <main class="batman-page">
    <header class="hero">
      <div class="hero-copy">
        <h1>Ilustración conceptual</h1>
        <p>de un artículo de periódico</p>
      </div>
    </header>

    <section class="vehicles">
      <div class="vehicle-grid">
        <Dialog v-for="pieza in piezas" :key="pieza.src">
          <DialogTrigger as-child>
            <button
              type="button"
              class="vehicle-card vehicle-card-trigger"
              :aria-label="`Ampliar ${pieza.label}`"
            >
              <iframe
                v-if="pieza.type === 'pdf'"
                :src="pieza.src"
                :title="pieza.label"
                class="vehicle-pdf"
                loading="lazy"
              />
              <img v-else :src="pieza.src" :alt="pieza.alt">

              <div class="vehicle-content">
                <h3>{{ pieza.label }}</h3>
              </div>
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay class="lightbox-overlay" />
            <DialogContent class="lightbox-content">
              <iframe
                v-if="pieza.type === 'pdf'"
                :src="pieza.src"
                :title="pieza.label"
                class="lightbox-pdf"
              />
              <img
                v-else
                :src="pieza.src"
                :alt="pieza.alt"
                class="lightbox-image"
              >
              <DialogClose class="lightbox-close" aria-label="Cerrar imagen">✕</DialogClose>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </div>

      <article class="project-note">
        <p>
          En este trabajo que se realizó para la asignatura de ilustración se pidió que
          elaboráramos una ilustración conceptual para un artículo del periódico. La técnica para
          hacerlo era libre y yo utilicé los lápices de colores.
        </p>
      </article>
    </section>
  </main>
</template>

<style scoped>
.batman-page {
  min-height: 100svh;
  color: #111827;
  background: #ffffff;
  font-family: "Avenir Next", "Segoe UI", sans-serif;
}

.hero {
  min-height: auto;
  display: grid;
  place-items: center;
  padding: clamp(2rem, 5vw, 3.5rem) 1rem 1rem;
  background: #ffffff;
}

.hero h1 {
  margin: 0;
  font-size: clamp(3rem, 10vw, 6rem);
  letter-spacing: 0;
  text-transform: none;
}

.hero-copy {
  text-align: center;
}

.hero p {
  margin: 0.35rem 0 0;
  font-size: clamp(1rem, 2.5vw, 1.45rem);
  color: #111827;
}

.vehicles {
  width: min(1200px, 94vw);
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(2.5rem, 6vw, 4rem);
}

.vehicle-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.project-note {
  margin-top: clamp(3rem, 8vw, 5rem);
  padding: clamp(1rem, 2.5vw, 1.4rem);
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 10px 26px #0000001a;
  font-size: clamp(0.98rem, 1.7vw, 1.08rem);
  line-height: 1.6;
}

.project-note p {
  margin: 0;
}

.vehicle-card {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 26px #0000001a;
}

.vehicle-card-trigger {
  width: 100%;
  text-align: left;
  cursor: zoom-in;
}

.vehicle-card img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.vehicle-pdf {
  display: block;
  width: 100%;
  height: min(70svh, 900px);
  border: 0;
  background: #ffffff;
}

.vehicle-content {
  padding: 1rem;
}

.vehicle-content h3 {
  margin: 0;
  font-size: 1.4rem;
}

.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: #00000099;
}

.lightbox-overlay[data-state="open"] {
  animation: overlay-in 220ms ease;
}

.lightbox-content {
  position: fixed;
  left: 50%;
  top: 50%;
  z-index: 80;
  width: min(94vw, 1020px);
  max-height: 92svh;
  transform: translate(-50%, -50%);
  border-radius: 0.85rem;
  border: 1px solid #d1d5db;
  background: #ffffff;
  padding: 0.8rem;
  box-shadow: 0 28px 65px #0000004d;
  outline: none;
  will-change: transform, opacity;
}

.lightbox-content[data-state="open"] {
  animation: lightbox-in 220ms ease-out both;
}

.lightbox-image {
  display: block;
  width: 100%;
  max-height: calc(92svh - 2rem);
  object-fit: contain;
  border-radius: 0.5rem;
}

.lightbox-pdf {
  display: block;
  width: 100%;
  height: calc(92svh - 2rem);
  border: 0;
}

.lightbox-close {
  position: absolute;
  top: 0.45rem;
  right: 0.45rem;
  width: 2rem;
  height: 2rem;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  background: #ffffff;
  color: #111827;
  cursor: pointer;
}

@keyframes overlay-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes lightbox-in {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>
