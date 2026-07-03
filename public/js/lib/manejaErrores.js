import { muestraError } from "./muestraError.js"

/**
 * Intercepta Response.prototype.json para capturar errores de parseo
 * y asegurar que se reporten correctamente en navegadores Chromium.
 */
{
  const originalJson = Response.prototype.json

  Response.prototype.json = function () {
    // Llamamos al método original usando el contexto (this) de la respuesta
    return originalJson.apply(this, arguments)
      .catch((/** @type {any} */ error) => {
        // Corrige un error de Chrome que evita el manejo correcto de errores.
        throw new Error(error)
      })
  }
}

window.onerror = function (
  /** @type {string} */ _message,
  /** @type {string} */ _url,
  /** @type {number} */ _line,
  /** @type {number} */ _column,
  /** @type {Error} */ errorObject
) {
  muestraError(errorObject)
  return true
}

window.addEventListener('unhandledrejection', event => {
  // Ignora los AbortError generados cuando el navegador cancela
  // una View Transition (comportamiento normal, no es un error real).
  if (event.reason instanceof DOMException &&
    event.reason.name === "AbortError" &&
    event.reason.message.includes("Transition")) {
    event.preventDefault()
    return
  }

  muestraError(event.reason)
  event.preventDefault()
})