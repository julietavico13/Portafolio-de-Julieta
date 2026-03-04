<template>
  <section class="project-three-page">
    <h1>Carteles</h1>
    <div class="carteles-grid">
      <img src="/imagenes/gula1.png" alt="Cartel gula 1">
      <img src="/imagenes/gula2.png" alt="Cartel gula 2">
      <img src="/imagenes/gula3.png" alt="Cartel gula 3">
    </div>
  </section>
</template>

<style scoped>
.project-three-page {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  padding: clamp(1.2rem, 4vw, 2rem) 1rem;
  background: #ffffff;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 6vw, 4rem);
  line-height: 1.1;
  color: #111827;
}

.carteles-grid {
  width: min(1100px, 95vw);
  display: grid;
  gap: 1rem;
}

.carteles-grid img {
  width: 100%;
  height: auto;
  border: 1px solid #d1d5db;
  border-radius: 0.75rem;
}

@media (min-width: 900px) {
  .carteles-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
