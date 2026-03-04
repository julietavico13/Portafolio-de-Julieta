<script setup lang="ts">
import { computed } from "vue"
import type { HTMLAttributes } from "vue"
import { DialogDescription, type DialogDescriptionProps } from "reka-ui"
import { cn } from "@/lib/utils"

const props = defineProps<DialogDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = computed(() => {
  const rest = { ...props }
  delete (rest as { class?: HTMLAttributes["class"] }).class
  return rest
})
</script>

<template>
  <DialogDescription
    v-bind="delegatedProps"
    data-slot="dialog-description"
    :class="cn(props.class)"
  >
    <slot />
  </DialogDescription>
</template>
