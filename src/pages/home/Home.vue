<script lang="ts" setup>
const botones = Array.from({ length: 6 }, (_, index) => `Proyecto ${index + 1}`)
</script>

<template>
  <section class="landing">
    <header class="portfolio-header">
      <h1>
        <span class="title-top">Portfolio de</span>
        <span class="title-bottom">Julieta Vico</span>
      </h1>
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
@import url("https://fonts.googleapis.com/css2?family=Carattere&display=swap");

.landing {
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: clamp(1rem, 2vw, 2rem);
  background: plum;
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
  margin: 0.85rem auto 1.6rem;
  width: fit-content;
  display: flex;
  flex-direction: column;
  font-family: "Carattere", "Times New Roman", serif;
  font-size: clamp(2.6rem, 8vw, 5.4rem);
  line-height: 0.9;
  gap: clamp(0.35rem, 1.8vw, 1rem);
  color: #101828;
}

.title-top,
.title-bottom {
  white-space: nowrap;
}

.title-top {
  align-self: flex-start;
  transform: translateX(-0.45em);
}

.title-bottom {
  align-self: flex-end;
  transform: translateX(0.7em);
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
