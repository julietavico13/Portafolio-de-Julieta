<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed, provide, ref } from "vue"
import { cn } from "@/lib/utils"
import { carouselContextKey } from "./carouselContext"

interface Props {
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()

const currentIndex = ref(0)
const itemCount = ref(0)

const hasPrev = computed(() => currentIndex.value > 0)
const hasNext = computed(() => currentIndex.value < itemCount.value - 1)

const prev = () => {
  if (!hasPrev.value) return
  currentIndex.value -= 1
}

const next = () => {
  if (!hasNext.value) return
  currentIndex.value += 1
}

const setItemCount = (count: number) => {
  itemCount.value = Math.max(0, count)
  if (currentIndex.value > itemCount.value - 1) {
    currentIndex.value = Math.max(0, itemCount.value - 1)
  }
}

provide(carouselContextKey, {
  currentIndex,
  itemCount,
  hasNext,
  hasPrev,
  next,
  prev,
  setItemCount,
})
</script>

<template>
  <div data-slot="carousel" :class="cn('relative', props.class)">
    <slot />
  </div>
</template>
