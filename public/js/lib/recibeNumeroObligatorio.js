import { recibeNumero } from "./recibeNumero.js"

/**
 * @param {FormData} formData
 * @param {string} parametro
 */
export function recibeNumeroObligatorio(formData, parametro) {
    const numero = recibeNumero(formData, parametro)
    if (numero === undefined) throw new Error(`Falta el valor de ${parametro}.`)
    return numero
}