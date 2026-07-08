/**
 * @param {FormData} formData
 * @param {string} parametro
 */
export function recibeNumero(formData, parametro) {
    const valor = formData.get(parametro)
    if (valor !== null && typeof valor !== "string")
        throw new Error(`El valor de ${parametro} debe ser texto.`)
    if (valor === null || valor === "") return undefined
    const numero = Number(valor)
    if (Number.isNaN(numero))
        throw new Error(`El valor de ${parametro} debe ser un número.`)
    return numero
}