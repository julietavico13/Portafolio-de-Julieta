<template>
  <main class="batman-page">
    <header class="hero">
      <div class="hero-copy">
        <h1>Tipografía</h1>
        <p>Inspirada en Jean-Michel Basquiat</p>
      </div>
    </header>

    <section class="vehicles">
      <div class="vehicle-grid">
        <article class="vehicle-card">
          <img src="/imagenes/basquiat1.png" alt="Basquiat 1">
          <div class="vehicle-content">
            <h3>Letra "O"</h3>
          </div>
        </article>

        <article class="vehicle-card">
          <img src="/imagenes/basquiat2.png" alt="Basquiat 2">
          <div class="vehicle-content">
            <h3>Letra "i"</h3>
          </div>
        </article>

        <article class="vehicle-card">
          <img src="/imagenes/basquiat3.png" alt="Basquiat 3">
          <div class="vehicle-content">
            <h3>Letra "x"</h3>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.batman-page {
  min-height: 100svh;
  color: #111827;
  background: #ffffff;
  font-family: "Avenir Next", "Segoe UI", sans-serif;
}

.hero {
  min-height: auto;
  display: grid;
  place-items: center;
  padding: clamp(2rem, 5vw, 3.5rem) 1rem 1rem;
  background: #ffffff;
}

.hero h1 {
  margin: 0;
  font-size: clamp(3rem, 10vw, 6rem);
  letter-spacing: 0;
  text-transform: none;
}

.hero-copy {
  text-align: center;
}

.hero p {
  margin: 0.35rem 0 0;
  font-size: clamp(1rem, 2.5vw, 1.45rem);
  color: #111827;
}

.vehicles {
  width: min(1200px, 94vw);
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(2.5rem, 6vw, 4rem);
}

.vehicle-grid {
  display: grid;
  gap: 1rem;
}

.vehicle-card {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  overflow: hidden;
}

.vehicle-card img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.vehicle-content {
  padding: 1rem;
}

.vehicle-content h3 {
  margin: 0;
  font-size: 1.4rem;
}

@media (min-width: 900px) {
  .vehicle-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
