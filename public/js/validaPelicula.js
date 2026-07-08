/**
 * @param { any } objeto
 * @returns {import("./PELICULA.js").PELICULA}
 */
export function validaPelicula(objeto) {

    if (typeof objeto.PEL_ELIMINADO !== "number" || isNaN(objeto.PEL_ELIMINADO))
        throw new Error("El campo eliminado debe ser número.")

    if (typeof objeto.PEL_ID !== "string" || objeto.PEL_ID === "")
        throw new Error("El id debe ser texto que no esté en blanco.")

    if (
        typeof objeto.PEL_MODIFICACION !== "number" || isNaN(objeto.PEL_MODIFICACION)
    )
        throw new Error("El campo modificacion debe ser número.")

    if (typeof objeto.PEL_TITULO !== "string" || objeto.PEL_TITULO === "")
        throw new Error("El título debe ser texto que no esté en blanco.")

    if (typeof objeto.PEL_GENERO !== "string" || objeto.PEL_GENERO === "")
        throw new Error("El género debe ser texto que no esté en blanco.")

    if (typeof objeto.PEL_DURACION !== "number" || isNaN(objeto.PEL_DURACION))
        throw new Error("La duración debe ser un número.")

    return objeto

}