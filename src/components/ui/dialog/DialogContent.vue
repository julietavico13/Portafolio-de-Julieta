<script setup lang="ts">
import { computed } from "vue"
import type { HTMLAttributes } from "vue"
import { DialogContent, type DialogContentProps } from "reka-ui"
import { cn } from "@/lib/utils"

const props = defineProps<DialogContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = computed(() => {
  const rest = { ...props }
  delete (rest as { class?: HTMLAttributes["class"] }).class
  return rest
})
</script>

<template>
  <DialogContent
    v-bind="delegatedProps"
    data-slot="dialog-content"
    :class="cn(props.class)"
  >
    <slot />
  </DialogContent>
</template>
