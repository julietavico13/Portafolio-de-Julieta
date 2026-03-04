<template>
  <section class="sobre-mi">
    <div class="contenido">
      <h1>Sobre mí</h1>
      <p>¡Hola! Me llamo Julieta Vico Martínez y estoy en 2º curso de Diseño y Tecnologías Creativas en la Universidad Politécnica de Valencia. 
        Tengo 20 años y vengo de Murcia, pero me mudé a Valencia para estudiar lo que más me gusta. 🙃
        Previamente hice el bachillerato artístico en el IES El Carmen, en Murcia. También acabé el conservatorio profesonial de música en Murcia, en la especialidad de Violonchelo.
      En mi portafolio se puede ver algunas de mis habilidades, ¡tanto en papel como en digital!</p>
    </div>
    <img
      class="foto-julieta"
      src="/imagenes/JulietaPortfolio.png"
      alt="Julieta Vico"
    >
  </section>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&display=swap");

.sobre-mi {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: clamp(1rem, 3vw, 2rem);
  background: #ffffff;
  overflow: hidden;
}

.contenido {
  position: relative;
  z-index: 1;
  width: min(440px, 92vw);
  margin-right: clamp(5rem, 16vw, 16rem);
  padding: clamp(1rem, 3vw, 1.6rem);
  border: 1px solid #d1d5db;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 10px 26px #0000001a;
  text-align: left;
}

h1 {
  margin: 0;
  font-family: "Outfit", sans-serif;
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
  .sobre-mi {
    justify-content: center;
    align-items: flex-start;
    padding-top: 1.1rem;
  }

  .contenido {
    margin-right: 0;
  }

  .foto-julieta {
    left: -4%;
    width: clamp(300px, 86vw, 620px);
  }
}
</style>
