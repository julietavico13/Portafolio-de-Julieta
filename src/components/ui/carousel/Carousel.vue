<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed, provide, ref } from "vue"
import { cn } from "@/lib/utils"
import { carouselContextKey } from "./carouselContext"

interface Props {
  class?: HTMLAttributes["class"]
  loop?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loop: false,
})

const currentIndex = ref(0)
const itemCount = ref(0)
const hasMultipleItems = computed(() => itemCount.value > 1)

const hasPrev = computed(() =>
  props.loop ? hasMultipleItems.value : currentIndex.value > 0,
)
const hasNext = computed(() =>
  props.loop ? hasMultipleItems.value : currentIndex.value < itemCount.value - 1,
)

const prev = () => {
  if (!hasMultipleItems.value) return

  if (currentIndex.value > 0) {
    currentIndex.value -= 1
    return
  }

  if (props.loop) {
    currentIndex.value = itemCount.value - 1
  }
}

const next = () => {
  if (!hasMultipleItems.value) return

  if (currentIndex.value < itemCount.value - 1) {
    currentIndex.value += 1
    return
  }

  if (props.loop) {
    currentIndex.value = 0
  }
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
