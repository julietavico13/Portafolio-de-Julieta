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
  { src: "/imagenes/gula1.png", alt: "Cartel gula 1", width: 1191, height: 1684 },
  { src: "/imagenes/gula2.png", alt: "Cartel gula 2", width: 1191, height: 1684 },
  { src: "/imagenes/gula3.png", alt: "Cartel gula 3", width: 1191, height: 1687 },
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
  <section class="project-three-page">
    <h1>Carteles</h1>
    <div class="carteles-grid">
      <Dialog v-for="cartel in carteles" :key="cartel.src">
        <DialogTrigger as-child>
          <button
            type="button"
            class="cartel-trigger"
            :aria-label="`Ampliar ${cartel.alt}`"
          >
            <img :src="cartel.src" :alt="cartel.alt" :width="cartel.width" :height="cartel.height">
          </button>
        </DialogTrigger>

        <DialogPortal>
          <DialogOverlay class="lightbox-overlay" />
          <DialogContent class="lightbox-content">
            <DialogTitle class="lightbox-title">{{ cartel.alt }}</DialogTitle>
            <img
              :src="cartel.src"
              :alt="cartel.alt"
              :width="cartel.width"
              :height="cartel.height"
              class="lightbox-image"
            >
            <DialogClose class="lightbox-close" aria-label="Cerrar imagen">✕</DialogClose>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </div>
  </section>
</template>

<style scoped>
.project-three-page {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  padding: clamp(1.2rem, 4vw, 2rem) 1rem;
  background: #ffffff;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 6vw, 4rem);
  line-height: 1.1;
  color: #111827;
}

.carteles-grid {
  width: min(1100px, 95vw);
  display: grid;
  gap: 1rem;
}

.cartel-trigger {
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 0.75rem;
  background: transparent;
  cursor: zoom-in;
}

.carteles-grid img {
  width: 100%;
  height: auto;
  border: 1px solid #d1d5db;
  border-radius: 0.75rem;
  box-shadow: 0 10px 26px #0000001a;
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
  color: #111827;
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
  .carteles-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
