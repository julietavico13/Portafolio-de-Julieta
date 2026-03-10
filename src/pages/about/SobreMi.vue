<template>
  <section class="relative min-h-svh overflow-hidden bg-gradient-to-br from-[#DEEDFF] via-[#9EB3FF] to-[#FFBFEC] px-4 py-6 sm:py-10">
    <div class="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 lg:flex-row lg:items-start lg:justify-end lg:pr-2">
      <div
        class="relative z-10 mt-10 w-full max-w-xl rounded-2xl border border-white/60 bg-[#DEEDFF] p-7 text-left shadow-xl sm:mt-12 sm:p-9 lg:mt-24 lg:ml-auto lg:translate-x-12 lg:p-10"
      >
        <h1 class="text-4xl font-semibold text-slate-900 sm:text-5xl lg:text-[3.25rem]">
          Sobre mí
        </h1>
        <p class="mt-4 text-base text-slate-700 sm:text-lg lg:text-xl">
          ¡Hola! Me llamo Julieta Vico Martínez y estoy en 2º curso de Diseño y Tecnologías
          Creativas en la Universidad Politécnica de Valencia. Tengo 20 años y vengo de Murcia,
          pero me mudé a Valencia para estudiar lo que más me gusta. 🙃 Previamente hice el
          bachillerato artístico en el IES El Carmen, en Murcia. También acabé el conservatorio
          profesonial de música en Murcia, en la especialidad de Violonchelo. En mi portafolio se
          puede ver algunas de mis habilidades, ¡tanto en papel como en digital!
        </p>

        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <div class="rounded-xl border border-white/70 bg-[#FFFCCE] p-4">
            <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Estudios
            </h2>
            <ul class="mt-2 space-y-2 text-sm text-slate-700">
              <li>2º curso en Diseño y Tecnologías Creativas (UPV)</li>
              <li>Bachillerato artístico (IES El Carmen, Murcia)</li>
              <li>Conservatorio profesional de música, especialidad Violonchelo</li>
            </ul>
          </div>
          <div class="rounded-xl border border-white/70 bg-[#FFFCCE] p-4">
            <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Habilidades
            </h2>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Ilustración
              </span>
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Tipografía
              </span>
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Cartelería
              </span>
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Fotografía
              </span>
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Diseño editorial
              </span>
              <span class="rounded-full bg-[#FFBFEC] px-3 py-1 text-xs font-semibold text-[#1B22A6]">
                Narrativa visual
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <img
      class="pointer-events-none select-none w-full max-w-[620px] sm:max-w-[720px] lg:absolute lg:bottom-0 lg:left-0 lg:w-[55vw] lg:max-w-[980px]"
      src="/imagenes/JulietaPortfolio.png"
      alt="Julieta Vico"
    >
  </section>
</template>
