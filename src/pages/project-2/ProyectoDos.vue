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
    src: "/imagenes/basquiat1.png",
    alt: 'Detalle de la letra "O"',
    width: 2362,
    height: 2362,
  },
  {
    label: 'Letra "i"',
    src: "/imagenes/basquiat2.png",
    alt: 'Detalle de la letra "i"',
    width: 2362,
    height: 2362,
  },
  {
    label: 'Letra "x"',
    src: "/imagenes/basquiat3.png",
    alt: 'Detalle de la letra "x"',
    width: 2362,
    height: 2362,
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
  <main class="batman-page">
    <header class="hero">
      <div class="hero-copy">
        <h1>Tipografía</h1>
        <p>inspirada en Jean-Michel Basquiat</p>
      </div>
    </header>

    <section class="vehicles">
      <div class="vehicle-grid">
        <Dialog v-for="letra in letras" :key="letra.src">
          <DialogTrigger as-child>
            <button
              type="button"
              class="vehicle-card vehicle-card-trigger"
              :aria-label="`Ampliar ${letra.label}`"
            >
              <img :src="letra.src" :alt="letra.alt" :width="letra.width" :height="letra.height">
              <div class="vehicle-content">
                <h3>{{ letra.label }}</h3>
              </div>
            </button>
          </DialogTrigger>

          <DialogPortal>
            <DialogOverlay class="lightbox-overlay" />
            <DialogContent class="lightbox-content">
              <DialogTitle class="lightbox-title">{{ letra.label }}</DialogTitle>
              <img
                :src="letra.src"
                :alt="letra.alt"
                :width="letra.width"
                :height="letra.height"
                class="lightbox-image"
              >
              <DialogClose class="lightbox-close" aria-label="Cerrar imagen">✕</DialogClose>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </div>

      <article class="project-note">
        <p>
          Este trabajo lo hice para la asignatura de tipografía. La tarea consistía en crear una
          tipografía para
          <a
            href="https://www.instagram.com/36daysoftype/"
            target="_blank"
            rel="noreferrer"
          >
            @36daysoftype
          </a>.
          Esta debía de ser realizada con técnica libre y aplicarla en tres letras distintas del
          abecedario.
        </p>
        <p>
          Para ello, pensé en inspirarme en la obra de Basquiat, un artista neoyorquino reconocido
          por su estilo de arte urbano, además de usar el óleo como técnica en muchas de sus obras.
          Es por eso que yo elegí este material para pintar mis letras.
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

.project-note p + p {
  margin-top: 0.75rem;
}

.project-note a {
  color: #111827;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.12em;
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

.lightbox-title {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
}

.lightbox-image {
  display: block;
  width: 100%;
  max-height: calc(92svh - 4.5rem);
  object-fit: contain;
  border-radius: 0.5rem;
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

@media (min-width: 900px) {
  .vehicle-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
