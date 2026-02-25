<script lang="ts" setup>
const botones = Array.from({ length: 6 }, (_, index) => `Proyecto ${index + 1}`)
</script>

<template>
  <section class="landing">
    <header class="portfolio-header">
      <h1>Portfolio de Julieta Vico</h1>
      <nav class="acciones" aria-label="Secciones del portfolio">
        <button
          v-for="(boton, index) in botones"
          :key="index"
          type="button"
          class="nav-btn"
        >
          {{ boton }}
        </button>
      </nav>
    </header>
  </section>
</template>

<style scoped>

.landing {
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: clamp(1rem, 2vw, 2rem);
  background: white;
}

.portfolio-header {
  width: min(920px, 100%);
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 0;
  background: transparent;
}

.tag {
  margin: 0;
  font-family: "Manrope", "Avenir Next", "Segoe UI", sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #0f766e;
}

h1 {
  margin: 0.85rem 0 1.6rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(2rem, 5vw, 3.8rem);
  line-height: 1.05;
  color: #101828;
}

.acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.nav-btn {
  min-width: 8.5rem;
  border-radius: 999px;
  border: 1px solid #1e293b33;
  padding: 0.68rem 1rem;
  font-family: "Manrope", "Avenir Next", "Segoe UI", sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  color: #1e293b;
  background: #ffffff;
  transition: background-color 0.2s ease;
}

.nav-btn:hover {
  background: #f8fafc;
}

@media (max-width: 640px) {
  .nav-btn {
    flex: 1 1 calc(50% - 0.7rem);
    min-width: 0;
  }
}
</style>
