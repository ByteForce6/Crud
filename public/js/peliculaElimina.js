import { ALMACEN_PELICULA, Bd } from "./Bd.js"
import { bdEjecuta } from "./lib/bdEjecuta.js"
import { peliculaBusca } from "./peliculaBusca.js"

/**
 * @param { string } id
 */
export async function peliculaElimina(id) {

    if (confirm('Confirma la eliminación')) {

        const modelo = await peliculaBusca(id)

        if (modelo !== undefined) {

            modelo.PEL_MODIFICACION = Date.now()
            modelo.PEL_ELIMINADO = 1
            await bdEjecuta(Bd, [ALMACEN_PELICULA], transaccion => {
                const almacenPelicula = transaccion.objectStore(ALMACEN_PELICULA)
                almacenPelicula.put(modelo)
            })

        }

        location.href = "index.html"

    }

}