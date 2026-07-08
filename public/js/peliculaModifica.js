import { ALMACEN_PELICULA, Bd } from "./Bd.js"
import { bdEjecuta } from "./lib/bdEjecuta.js"
import { recibeTextoObligatorio } from "./lib/recibeTextoObligatorio.js"
import { recibeNumeroObligatorio } from "./lib/recibeNumeroObligatorio.js"
import { peliculaBusca } from "./peliculaBusca.js"

/**
 * @param {SubmitEvent} event
 * @param {string} id
 */
export async function peliculaModifica(event, id) {

    event.preventDefault()
    const target = event.target

    if (!(target instanceof HTMLFormElement))
        throw new Error("target no es de tipo form.")

    const formData = new FormData(target)

    const titulo = recibeTextoObligatorio(formData, "titulo")
    const genero = recibeTextoObligatorio(formData, "genero")
    const duracion = recibeNumeroObligatorio(formData, "duracion")

    const anterior = await peliculaBusca(id)

    if (anterior !== undefined) {

        anterior.PEL_TITULO = titulo
        anterior.PEL_GENERO = genero
        anterior.PEL_DURACION = duracion
        anterior.PEL_MODIFICACION = Date.now()

        await bdEjecuta(Bd, [ALMACEN_PELICULA], transaccion => {
            const almacenPelicula = transaccion.objectStore(ALMACEN_PELICULA)
            almacenPelicula.put(anterior)
        })

        location.href = "index.html"

    }

}