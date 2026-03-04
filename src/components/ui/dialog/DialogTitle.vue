<script setup lang="ts">
import { computed } from "vue"
import type { HTMLAttributes } from "vue"
import { DialogTitle, type DialogTitleProps } from "reka-ui"
import { cn } from "@/lib/utils"

const props = defineProps<DialogTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = computed(() => {
  const rest = { ...props }
  delete (rest as { class?: HTMLAttributes["class"] }).class
  return rest
})
</script>

<template>
  <DialogTitle
    v-bind="delegatedProps"
    data-slot="dialog-title"
    :class="cn(props.class)"
  >
    <slot />
  </DialogTitle>
</template>
