<template>
  <section class="sobre-mi">
    <h1>Sobre mí</h1>
    <p>Hola soy Julieta</p>
  </section>
</template>

<style scoped>
.sobre-mi {
  min-height: 100svh;
  display: grid;
  place-items: center;
  text-align: center;
  background: #ffffff;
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
</style>
