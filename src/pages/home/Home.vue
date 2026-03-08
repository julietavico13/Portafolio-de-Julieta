<script lang="ts" setup>
import { Mail } from "lucide-vue-next"
import { ref } from "vue"
import { RouterLink } from "vue-router"

const botones = [
  { texto: "Sobre mí", clase: "postit-1", ruta: "/sobre-mi" },
  { texto: "Proyecto 1", clase: "postit-2", ruta: "/proyecto-1" },
  { texto: "Proyecto 2", clase: "postit-3", ruta: "/proyecto-2" },
  { texto: "Proyecto 3", clase: "postit-4", ruta: "/proyecto-3" },
  { texto: "Proyecto 4", clase: "postit-5", ruta: "/proyecto-4" },
  { texto: "Proyecto 5", clase: "postit-6", ruta: "/proyecto-5" },
]

const nombre = ref("")
const apellidos = ref("")
const mensaje = ref("")

const enviarMensaje = () => {
  const nombreCompleto = [nombre.value.trim(), apellidos.value.trim()]
    .filter(Boolean)
    .join(" ")

  const asunto = nombreCompleto
    ? `Contacto de ${nombreCompleto}`
    : "Contacto desde el portafolio"

  const body = mensaje.value.trim()
  const mailto = `mailto:julietavico06@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(body)}`
  window.location.href = mailto
}
</script>

<template>
  <main class="home-page">
    <section class="landing">
      <header class="portfolio-header">
        <h1>
          <span class="title-top">Portafolio de</span>
          <span class="title-bottom">Julieta Vico</span>
        </h1>
      </header>
      <div class="book-stage">
        <figure class="book-figure">
          <img
            class="book-image"
            src="/imagenes/libro.png"
            alt="Libro con post-its de colores"
          >
          <nav class="book-postits" aria-label="Secciones del portafolio">
            <template v-for="boton in botones" :key="boton.texto">
              <RouterLink
                v-if="boton.ruta"
                :to="boton.ruta"
                :class="['postit', boton.clase]"
              >
                {{ boton.texto }}
              </RouterLink>
              <button
                v-else
                type="button"
                :class="['postit', boton.clase]"
              >
                {{ boton.texto }}
              </button>
            </template>
          </nav>
        </figure>
      </div>
    </section>

    <section class="contacto" aria-label="Formulario de contacto">
      <div class="contacto-wrap">
        <h2>Contacta conmigo</h2>

        <form class="contacto-form" @submit.prevent="enviarMensaje">
          <div class="campo">
            <label for="nomen">Nombre</label>
            <input id="nomen" v-model="nombre" type="text" required>
          </div>

          <div class="campo">
            <label for="cognomen">Apellidos</label>
            <input id="cognomen" v-model="apellidos" type="text" required>
          </div>

          <div class="campo">
            <label for="mensaje" class="mensaje-label">
              Mensaje
              <Mail class="mensaje-icon" />
            </label>
            <textarea
              id="mensaje"
              v-model="mensaje"
              rows="6"
              required
            />
          </div>

          <button type="submit" class="submit-button">Enviar solicitud</button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&display=swap");

.home-page {
  background: rgb(247, 240, 104);
}

.landing {
  --page-pad: clamp(0.8rem, 2.2vw, 1.8rem);
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  padding: var(--page-pad);
  background: rgb(247, 240, 104);
  overflow: hidden;
}

.portfolio-header {
  position: relative;
  z-index: 3;
  width: 100%;
}

h1 {
  margin: 0;
  width: fit-content;
  display: flex;
  flex-direction: column;
  font-family: "Outfit", sans-serif;
  font-size: clamp(3.3rem, 9.4vw, 7.2rem);
  line-height: 0.9;
  gap: clamp(0.2rem, 0.8vw, 0.6rem);
  color: #101828;
}

.title-top {
  white-space: nowrap;
  align-self: flex-start;
}

.title-bottom {
  white-space: nowrap;
  align-self: flex-start;
  transform: none;
}

.book-stage {
  position: absolute;
  inset: 0 0 calc(-1 * var(--page-pad)) 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1;
}

.book-figure {
  position: relative;
  width: min(84vw, 1050px);
}

.book-image {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
}

.book-postits {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.postit {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #1e293b33;
  border-radius: 999px;
  padding: 0.4rem 0.7rem;
  background: #ffffff;
  color: #1e293b;
  font-family: "Avenir Next", "Segoe UI", sans-serif;
  font-size: clamp(0.6rem, 0.95vw, 0.92rem);
  font-weight: 600;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  transform: translate(-50%, -50%);
  transition: background-color 0.2s ease;
}

.postit:hover {
  background: #f8fafc;
}

.postit:focus-visible {
  outline: 2px solid #111827;
  outline-offset: 2px;
  border-radius: 999px;
}

.postit-1 {
  left: 36%;
  top: 49.6%;
  width: 9.8%;
  height: 4.8%;
}

.postit-2 {
  left: 37.1%;
  top: 62.4%;
  width: 8.4%;
  height: 4.4%;
}

.postit-3 {
  left: 48.9%;
  top: 62.9%;
  width: 8.9%;
  height: 4.6%;
}

.postit-4 {
  left: 54.9%;
  top: 47.9%;
  width: 9.2%;
  height: 4.6%;
}

.postit-5 {
  left: 63.2%;
  top: 34.8%;
  width: 8.8%;
  height: 4.4%;
}

.postit-6 {
  left: 70.5%;
  top: 42.4%;
  width: 8.8%;
  height: 4.4%;
}

.contacto {
  padding: clamp(2rem, 6vw, 4rem) 1rem;
  background: #f3f4f6;
}

.contacto-wrap {
  width: min(100%, 760px);
  margin: 0 auto;
}

.contacto h2 {
  margin: 0;
  text-align: center;
  font-size: clamp(1.8rem, 3.5vw, 2.2rem);
  color: #111827;
}

.contacto-form {
  margin-top: clamp(1.2rem, 2.5vw, 1.6rem);
  display: grid;
  gap: 1rem;
  padding: clamp(1.25rem, 2.6vw, 2rem);
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 10px 26px #00000014;
}

.campo {
  display: grid;
  gap: 0.45rem;
}

.campo label {
  font-weight: 600;
  font-size: 0.95rem;
  color: #1f2937;
}

.mensaje-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.mensaje-icon {
  width: 1rem;
  height: 1rem;
}

.campo input,
.campo textarea {
  width: 100%;
  min-height: 2.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.65rem;
  background: #ffffff;
  padding: 0.6rem 0.75rem;
  color: #111827;
}

.campo textarea {
  min-height: 8rem;
  resize: vertical;
}

.campo input:focus-visible,
.campo textarea:focus-visible {
  outline: 2px solid #6a5acd;
  outline-offset: 1px;
}

.submit-button {
  width: 100%;
  min-height: 2.9rem;
  border: 0;
  border-radius: 0.7rem;
  background: rgb(106, 90, 205);
  color: #ffffff;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-button:hover {
  background: rgb(88, 75, 171);
}

@media (max-width: 900px) {
  h1 {
    font-size: clamp(2.9rem, 12vw, 5.2rem);
  }

  .book-figure {
    width: min(94vw, 880px);
  }

  .postit {
    font-size: clamp(0.5rem, 1.65vw, 0.78rem);
    padding: 0.32rem 0.52rem;
  }
}

@media (max-width: 640px) {
  .landing {
    --page-pad: 0.85rem;
  }

  .book-figure {
    width: min(98vw, 720px);
  }
}
</style>
