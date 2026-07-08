import { peliculaConsultaTodos } from "./peliculaConsultaTodos.js"
import { peliculasReemplaza } from "./peliculasReemplaza.js"
import { esperaUnPocoYSincroniza } from "./esperaUnPocoYSincroniza.js"
import { consume } from "./lib/consume.js"
import { enviaJsonRecibeJson } from "./lib/enviaJsonRecibeJson.js"
import { muestraError } from "./lib/muestraError.js"
import { renderiza } from "./renderiza.js"
import { validaPeliculas } from "./validaPeliculas.js"

export async function sincroniza() {

    try {

        if (navigator.onLine) {
            const todos = await peliculaConsultaTodos()
            const respuesta =
                await consume(enviaJsonRecibeJson("php/sincroniza.php", todos))
            const peliculas = validaPeliculas(await respuesta.json())
            await peliculasReemplaza(peliculas)
            renderiza(peliculas)
        }

    } catch (error) {

        muestraError(error)

    }

    esperaUnPocoYSincroniza()

}