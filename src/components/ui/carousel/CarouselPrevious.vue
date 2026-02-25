<script setup lang="ts">
import { ChevronLeft } from "lucide-vue-next"
import { inject } from "vue"
import { Button } from "@/components/ui/button"
import { carouselContextKey } from "./carouselContext"

const carousel = inject(carouselContextKey)

if (!carousel) {
  throw new Error("CarouselPrevious must be used inside Carousel.")
}
</script>

<template>
  <Button
    type="button"
    variant="outline"
    size="icon"
    class="absolute left-2 top-1/2 -translate-y-1/2"
    :disabled="!carousel.hasPrev.value"
    @click="carousel.prev"
  >
    <ChevronLeft class="size-4" />
    <span class="sr-only">Anterior</span>
  </Button>
</template>
