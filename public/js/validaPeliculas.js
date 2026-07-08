import { validaPelicula } from "./validaPelicula.js"

/**
 * @param { any } objetos
 * @returns {import("./PELICULA.js").PELICULA[]}
 */
export function validaPeliculas(objetos) {
    if (!Array.isArray(objetos))
        throw new Error("no se recibió un arreglo.")
    /**
     * @type {import("./PELICULA.js").PELICULA[]}
     */
    const arreglo = []
    for (const objeto of objetos) {
        arreglo.push(validaPelicula(objeto))
    }
    return arreglo
}