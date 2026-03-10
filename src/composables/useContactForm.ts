import { computed, ref } from "vue"

type ContactOptions = {
  email: string
}

export const useContactForm = (options: ContactOptions) => {
  const nombre = ref("")
  const apellidos = ref("")
  const mensaje = ref("")

  const nombreCompleto = computed(() =>
    [nombre.value.trim(), apellidos.value.trim()].filter(Boolean).join(" "),
  )

  const asunto = computed(() =>
    nombreCompleto.value
      ? `Contacto de ${nombreCompleto.value}`
      : "Contacto desde el portafolio",
  )

  const mailto = computed(() => {
    const body = mensaje.value.trim()
    const subject = encodeURIComponent(asunto.value)
    const content = encodeURIComponent(body)
    return `mailto:${options.email}?subject=${subject}&body=${content}`
  })

  const enviar = () => {
    window.location.href = mailto.value
  }

  return {
    nombre,
    apellidos,
    mensaje,
    enviar,
  }
}
