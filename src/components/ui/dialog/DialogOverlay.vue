<script setup lang="ts">
import { computed } from "vue"
import type { HTMLAttributes } from "vue"
import { DialogOverlay, type DialogOverlayProps } from "reka-ui"
import { cn } from "@/lib/utils"

const props = defineProps<DialogOverlayProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = computed(() => {
  const rest = { ...props }
  delete (rest as { class?: HTMLAttributes["class"] }).class
  return rest
})
</script>

<template>
  <DialogOverlay
    v-bind="delegatedProps"
    data-slot="dialog-overlay"
    :class="cn(props.class)"
  >
    <slot />
  </DialogOverlay>
</template>
