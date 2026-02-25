<script setup lang="ts">
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const comics = ["/imagenes/comic1.png", "/imagenes/comic2.png"]
</script>

<template>
  <section class="comic-page">
    <h1>Cómic</h1>

    <Carousel class="comic-carousel">
      <CarouselContent>
        <CarouselItem v-for="comic in comics" :key="comic">
          <img class="comic-image" :src="comic" alt="Cómic de Julieta Vico">
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  </section>
</template>

<style scoped>
.comic-page {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(1.2rem, 4vw, 2.2rem) 1rem;
  background: #be6fff;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
  color: #111827;
}

.comic-carousel {
  width: min(92vw, 900px);
  margin-top: clamp(1rem, 2.5vw, 1.6rem);
}

.comic-image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
}
</style>
