<script setup lang="ts">
import { House } from "lucide-vue-next"
import { computed } from "vue"
import { RouterLink, RouterView, useRoute } from "vue-router"

const route = useRoute()
const showHomeShortcut = computed(() => route.path !== "/")
</script>

<template>
  <main>
    <RouterLink
      v-if="showHomeShortcut"
      to="/"
      class="fixed right-3 top-3 z-50 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-lg transition hover:bg-slate-50"
      aria-label="Volver a la página principal"
    >
      <House class="h-5 w-5" />
    </RouterLink>
    <RouterView />
  </main>
</template>
