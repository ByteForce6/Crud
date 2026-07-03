import { htmlentities } from "./lib/htmlentities.js"
import { muestraObjeto } from "./lib/muestraObjeto.js"

/**
 * @param {import("./PASATIEMPO.js").PASATIEMPO[]} pasatiempos
 */
export function renderiza(pasatiempos) {
    let render = ""
    for (const modelo of pasatiempos) {
        const nombre = htmlentities(modelo.PAS_NOMBRE)
        const searchParams = new URLSearchParams([["id", modelo.PAS_ID]])
        const params = htmlentities(searchParams.toString())
        render += /* html */
            `<li>
     <p><a class="md-one-line" href="modifica.html?${params}"><span class="headline">${nombre}</span></a></p>
    </li>`
    }
    muestraObjeto(
        document,
        {
            lista: { innerHTML: render }
        }
    )
}
