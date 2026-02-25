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
    <img
      class="corner-image"
      src="/imagenes/JulietaPortfolio.png"
      alt="Julieta Vico"
    >
  </section>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Carattere&display=swap");

.landing {
  position: relative;
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: clamp(1rem, 2vw, 2rem);
  background: rgb(247, 240, 104);
  overflow: hidden;
}

.portfolio-header {
  position: relative;
  z-index: 1;
  width: min(920px, 100%);
  padding: clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(-4.5rem, -11vh, -2rem);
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
  font-family: "Carattere", serif;
  font-size: clamp(3.4rem, 10.5vw, 7.6rem);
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
  width: min(100%, 34rem);
  margin: clamp(0.45rem, 1.2vw, 0.85rem) auto 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
}

.nav-btn {
  width: 100%;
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

.corner-image {
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 2;
  width: clamp(280px, 48vw, 760px);
  transform: translateX(-18%);
  height: auto;
  pointer-events: none;
  user-select: none;
}

@media (max-width: 640px) {
  .portfolio-header {
    margin-top: clamp(-2.2rem, -6vh, -1rem);
  }

  .corner-image {
    width: clamp(220px, 70vw, 420px);
    transform: translateX(-20%);
  }

  .nav-btn {
    font-size: 0.84rem;
    padding: 0.6rem 0.55rem;
  }
}
</style>
