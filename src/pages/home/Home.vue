<script lang="ts" setup>
import { Instagram, Mail } from "lucide-vue-next"
import { ref } from "vue"
import { RouterLink } from "vue-router"

const botones = [
  { texto: "Proyecto 3", clase: "postit-1", ruta: "/proyecto-3" },
  { texto: "Sobre mí", clase: "postit-2", ruta: "/sobre-mi" },
  { texto: "Proyecto 1", clase: "postit-3", ruta: "/proyecto-1" },
  { texto: "Proyecto 5", clase: "postit-4", ruta: "/proyecto-5" },
  { texto: "Proyecto 2", clase: "postit-5", ruta: "/proyecto-2" },
  { texto: "Proyecto 4", clase: "postit-6", ruta: "/proyecto-4" },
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
        <a
          href="https://instagram.com/julieta133ob1"
          target="_blank"
          rel="noreferrer"
          class="hero-instagram"
        >
          <Instagram class="hero-instagram-icon" />
          <span>@julieta133ob1</span>
        </a>

        <h1 class="hero-sign">
          <span class="hero-bracket">[</span>
          <span class="hero-name">
            <span class="title-top">Portafolio de</span>
            <span class="title-bottom">Julieta Vico</span>
          </span>
          <span class="hero-bracket">]</span>
        </h1>
      </header>

      <nav class="landing-postits" aria-label="Secciones del portafolio">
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
@import url("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Outfit:wght@700;800&display=swap");

.home-page {
  background: #0a7e61;
}

.landing {
  position: relative;
  min-height: 100svh;
  padding: clamp(1rem, 2.4vw, 1.8rem);
  background:
    linear-gradient(
      to bottom,
      #bc64a8 0%,
      #bc64a8 54%,
      #86c8ca 54%,
      #86c8ca 61%,
      #7dc3c8 61%,
      #7dc3c8 68%,
      #63bcb9 68%,
      #63bcb9 75%,
      #27a687 75%,
      #27a687 82%,
      #0f976f 82%,
      #0f976f 89%,
      #0a7e61 89%,
      #0a7e61 100%
    );
  overflow: hidden;
}

.landing::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 54%;
  height: 7%;
  z-index: 2;
  background: #86c8ca;
}

.landing::after {
  content: "";
  position: absolute;
  top: 49.2%;
  left: clamp(0.3rem, 4vw, 3rem);
  width: clamp(14rem, 36vw, 28rem);
  height: clamp(4rem, 10vw, 6.8rem);
  z-index: 3;
  background: #86c8ca;
  border-top-left-radius: 1.2rem;
  border-top-right-radius: 1.2rem;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  box-shadow: none;
}

.portfolio-header {
  margin-top: clamp(4.1rem, 10vw, 7.8rem);
  position: relative;
  z-index: 4;
  width: 100%;
  display: grid;
  place-items: center;
}

.hero-instagram {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: clamp(0.7rem, 1.4vw, 1.1rem);
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: #00000026;
  color: #f4f7f5;
  font-family: "Avenir Next", "Segoe UI", sans-serif;
  font-size: clamp(0.88rem, 1.3vw, 1.08rem);
  font-weight: 600;
  text-decoration: none;
}

.hero-instagram-icon {
  width: 1.05rem;
  height: 1.05rem;
}

.hero-sign {
  margin: 0;
  display: inline-flex;
  align-items: stretch;
  gap: clamp(0.8rem, 2vw, 1.6rem);
  color: #f7e55b;
}

.hero-name {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: "Outfit", sans-serif;
  font-size: clamp(3.2rem, 9vw, 6.2rem);
  line-height: 0.9;
  gap: clamp(0.2rem, 0.8vw, 0.6rem);
  color: #f4f7f5;
  text-align: center;
}

.title-top,
.title-bottom {
  white-space: nowrap;
  align-self: center;
}

.hero-bracket {
  display: flex;
  align-items: center;
  font-size: clamp(7.4rem, 14vw, 11.5rem);
  line-height: 0.9;
  font-family: "Times New Roman", serif;
  font-weight: 700;
}

.landing-postits {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
}

.postit {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #b7aa4f;
  border-radius: 0.15rem;
  padding: 0.62rem 1.15rem;
  background: #efe97a;
  color: #171717;
  font-family: "Avenir Next", "Segoe UI", sans-serif;
  font-size: clamp(1.02rem, 1.45vw, 1.4rem);
  font-weight: 600;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  transform: translate(-50%, -100%);
  box-shadow: none;
  transition: transform 0.18s ease;
  pointer-events: auto;
}

.postit:hover {
  transform: translate(-50%, -102%);
  box-shadow: none;
}

.postit:focus-visible {
  outline: 2px solid #111827;
  outline-offset: 2px;
  border-radius: 0.15rem;
}

.postit-1 {
  left: 54%;
  top: 68%;
}

.postit-2 {
  left: 21%;
  top: 61%;
}

.postit-3 {
  left: 23%;
  top: 82%;
}

.postit-4 {
  left: 83%;
  top: 61%;
}

.postit-5 {
  left: 40%;
  top: 75%;
}

.postit-6 {
  left: 75%;
  top: 89%;
}

.contacto {
  padding: clamp(2rem, 6vw, 4rem) 1rem;
  background: #0a7e61;
}

.contacto-wrap {
  width: min(100%, 760px);
  margin: 0 auto;
}

.contacto h2 {
  margin: 0;
  text-align: center;
  font-size: clamp(1.8rem, 3.5vw, 2.2rem);
  color: #f4f7f5;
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
  background: #f6e84d;
  color: #111827;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-button:hover {
  background: #e9da3f;
}

@media (max-width: 900px) {
  .hero-name {
    font-size: clamp(2.6rem, 12vw, 4.6rem);
  }

  .hero-bracket {
    font-size: clamp(5.9rem, 17vw, 8.7rem);
  }

  .postit {
    font-size: clamp(0.9rem, 2.4vw, 1.25rem);
    padding: 0.5rem 0.9rem;
  }

  .postit-1 {
    left: 51%;
    top: 68%;
  }

  .postit-2 {
    left: 23%;
    top: 61%;
  }

  .postit-3 {
    left: 24%;
    top: 82%;
  }

  .postit-4 {
    left: 82%;
    top: 61%;
  }

  .postit-5 {
    left: 44%;
    top: 75%;
  }

  .postit-6 {
    left: 74%;
    top: 89%;
  }
}

@media (max-width: 640px) {
  .landing {
    min-height: 100svh;
    padding: 1rem 0.9rem 1.4rem;
  }

  .landing::after {
    left: clamp(0.2rem, 2vw, 0.8rem);
    width: clamp(11rem, 52vw, 16rem);
    height: clamp(3.2rem, 14vw, 4.8rem);
  }

  .portfolio-header {
    margin-top: 2.8rem;
  }

  .hero-instagram {
    font-size: 0.84rem;
    padding: 0.3rem 0.58rem;
  }

  .landing-postits {
    position: absolute;
    inset: 0;
    margin-top: 0;
    display: block;
    padding: 0;
  }

  .postit {
    position: absolute;
    transform: translate(-50%, -100%);
    width: auto;
    min-height: 0;
    font-size: clamp(0.88rem, 3.9vw, 1.08rem);
    padding: 0.42rem 0.72rem;
  }

  .postit:hover {
    transform: translate(-50%, -102%);
  }

  .postit-1 {
    left: 50%;
    top: 68%;
  }

  .postit-2 {
    left: 24%;
    top: 61%;
  }

  .postit-3 {
    left: 24%;
    top: 82%;
  }

  .postit-4 {
    left: 80%;
    top: 61%;
  }

  .postit-5 {
    left: 45%;
    top: 75%;
  }

  .postit-6 {
    left: 74%;
    top: 89%;
  }
}
</style>
