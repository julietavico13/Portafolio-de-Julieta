<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { VNode } from "vue"
import { Comment, Fragment, computed, inject, useSlots, watchEffect } from "vue"
import { cn } from "@/lib/utils"
import { carouselContextKey } from "./carouselContext"

interface Props {
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()
const slots = useSlots()
const carousel = inject(carouselContextKey)

if (!carousel) {
  throw new Error("CarouselContent must be used inside Carousel.")
}

const countSlides = (nodes: VNode[]): number =>
  nodes.reduce((total, node) => {
    if (node.type === Comment) return total

    if (node.type === Fragment && Array.isArray(node.children)) {
      return total + countSlides(node.children as VNode[])
    }

    return total + 1
  }, 0)

watchEffect(() => {
  const nodes = slots.default?.() ?? []
  const count = countSlides(nodes as VNode[])
  carousel.setItemCount(count)
})

const contentStyle = computed(() => ({
  transform: `translateX(-${carousel.currentIndex.value * 100}%)`,
}))
</script>

<template>
  <div data-slot="carousel-content-container" class="overflow-hidden">
    <div
      data-slot="carousel-content"
      :class="cn('flex transition-transform duration-300 ease-out', props.class)"
      :style="contentStyle"
    >
      <slot />
    </div>
  </div>
</template>
