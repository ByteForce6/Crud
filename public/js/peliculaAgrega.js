import { ALMACEN_PELICULA, Bd } from "./Bd.js"
import { bdEjecuta } from "./lib/bdEjecuta.js"
import { creaIdCliente } from "./lib/creaIdCliente.js"
import { recibeTextoObligatorio } from "./lib/recibeTextoObligatorio.js"
import { recibeNumeroObligatorio } from "./lib/recibeNumeroObligatorio.js"

/**
 * @param {SubmitEvent} event
 */
export async function peliculaAgrega(event) {

    event.preventDefault()
    const target = event.target

    if (!(target instanceof HTMLFormElement))
        throw new Error("target no es de tipo form.")

    const formData = new FormData(target)

    const modelo = {
        PEL_ID: creaIdCliente(Date.now().toString()),
        PEL_TITULO: recibeTextoObligatorio(formData, "titulo"),
        PEL_GENERO: recibeTextoObligatorio(formData, "genero"),
        PEL_DURACION: recibeNumeroObligatorio(formData, "duracion"),
        PEL_MODIFICACION: Date.now(),
        PEL_ELIMINADO: 0,
    }

    await bdEjecuta(Bd, [ALMACEN_PELICULA], transaccion => {
        const almacenPelicula = transaccion.objectStore(ALMACEN_PELICULA)
        almacenPelicula.add(modelo)
    })

    location.href = "index.html"

}