<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next"
import { inject } from "vue"
import { Button } from "@/components/ui/button"
import { carouselContextKey } from "./carouselContext"

const carousel = inject(carouselContextKey)

if (!carousel) {
  throw new Error("CarouselNext must be used inside Carousel.")
}
</script>

<template>
  <Button
    type="button"
    variant="outline"
    size="icon"
    class="absolute right-2 top-1/2 -translate-y-1/2"
    :disabled="!carousel.hasNext.value"
    @click="carousel.next"
  >
    <ChevronRight class="size-4" />
    <span class="sr-only">Siguiente</span>
  </Button>
</template>
