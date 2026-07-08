import { htmlentities } from "./lib/htmlentities.js"
import { muestraObjeto } from "./lib/muestraObjeto.js"

/**
 * @param {import("./PELICULA.js").PELICULA[]} peliculas
 */
export function renderiza(peliculas) {
    let render = ""
    for (const modelo of peliculas) {
        const titulo = htmlentities(modelo.PEL_TITULO)
        const searchParams = new URLSearchParams([["id", modelo.PEL_ID]])
        const params = htmlentities(searchParams.toString())
        render += /* html */
            `<li>
     <p><a class="md-two-line" href="modifica.html?${params}"><span class="headline">${titulo}</span></a></p>
    </li>`
    }
    muestraObjeto(
        document,
        {
            lista: { innerHTML: render }
        }
    )
}
