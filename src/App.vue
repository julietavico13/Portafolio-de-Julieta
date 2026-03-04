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
      class="home-shortcut"
      aria-label="Volver a la página principal"
    >
      <House />
    </RouterLink>
    <RouterView />
  </main>
</template>

<style scoped>
.home-shortcut {
  position: fixed;
  top: clamp(0.7rem, 2vw, 1.1rem);
  right: clamp(0.7rem, 2vw, 1.1rem);
  z-index: 50;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  display: grid;
  place-items: center;
  text-decoration: none;
  box-shadow: 0 8px 24px #0000001a;
}

.home-shortcut:hover {
  background: #f9fafb;
}

.home-shortcut :deep(svg) {
  width: 1.2rem;
  height: 1.2rem;
}
</style>
