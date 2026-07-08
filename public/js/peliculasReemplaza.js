import { bdEjecuta } from "./lib/bdEjecuta.js"
import { ALMACEN_PELICULA, Bd } from "./Bd.js"

/**
 * Borra el contenido del almacén PELICULA y guarda nuevas películas.
 * @param {import("./PELICULA.js").PELICULA[]} nuevasPeliculas
 */
export async function peliculasReemplaza(nuevasPeliculas) {
    return bdEjecuta(Bd, [ALMACEN_PELICULA], transaccion => {
        const almacenPelicula = transaccion.objectStore(ALMACEN_PELICULA)
        almacenPelicula.clear()
        for (const objeto of nuevasPeliculas) {
            almacenPelicula.add(objeto)
        }
    })
}