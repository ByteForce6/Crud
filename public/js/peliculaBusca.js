import { bdConsulta } from "./lib/bdConsulta.js"
import { validaPelicula } from "./validaPelicula.js"
import { ALMACEN_PELICULA, Bd } from "./Bd.js"

/**
 * @param {string} id
 */
export async function peliculaBusca(id) {

    return bdConsulta(Bd, [ALMACEN_PELICULA],
        /**
         * @param {(resultado: import("./PELICULA.js").PELICULA|undefined)
         *                                                            => any} resolve 
         */
        (transaccion, resolve) => {

            /* Pide el primer objeto de ALMACEN_PELICULA que tenga como llave
             * primaria el valor del parámetro id. */
            const consulta = transaccion.objectStore(ALMACEN_PELICULA).get(id)

            // onsuccess se invoca solo una vez, devolviendo el objeto solicitado.
            consulta.onsuccess = () => {
                /* Se recupera el objeto solicitado usando
                 *  consulta.result
                 * Si el objeto no se encuentra se recupera undefined. */
                const objeto = consulta.result
                if (objeto !== undefined) {
                    const modelo = validaPelicula(objeto)
                    if (modelo.PEL_ELIMINADO === 0) {
                        resolve(modelo)
                        return
                    }
                }
                resolve(undefined)

            }

        })

}