<template>
  <section class="sobre-mi">
    <div class="contenido">
      <h1>Sobre mí</h1>
      <p>Hola soy Julieta</p>
    </div>
    <img
      class="foto-julieta"
      src="/imagenes/JulietaPortfolio.png"
      alt="Julieta Vico"
    >
  </section>
</template>

<style scoped>
.sobre-mi {
  position: relative;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: #92f63b;
  overflow: hidden;
}

.contenido {
  position: relative;
  z-index: 1;
  text-align: center;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 6vw, 4rem);
  line-height: 1.1;
}

p {
  margin: 0.75rem 0 0;
  font-size: clamp(1rem, 2.2vw, 1.4rem);
  color: #374151;
}

.foto-julieta {
  position: absolute;
  left: -3%;
  bottom: 0;
  width: clamp(420px, 56vw, 980px);
  height: auto;
  pointer-events: none;
  user-select: none;
}

@media (max-width: 640px) {
  .foto-julieta {
    left: -4%;
    width: clamp(300px, 86vw, 620px);
  }
}
</style>
