export const ALMACEN_PELICULA = "PELICULA"
export const PEL_ID = "PEL_ID"
export const INDICE_TITULO = "INDICE_TITULO"
export const PEL_TITULO = "PEL_TITULO"
const BD_NOMBRE = "sincro"
const BD_VERSION = 2


/** @type { Promise<IDBDatabase> } */
export const Bd = new Promise((resolve, reject) => {

    /* Se solicita abrir la base de datos, indicando nombre y
     * número de versión. */
    const solicitud = indexedDB.open(BD_NOMBRE, BD_VERSION)

    // Si se presenta un error, rechaza la promesa.
    solicitud.onerror = () => reject(solicitud.error)

    // Si se abre con éxito, devuelve una conexión a la base de datos.
    solicitud.onsuccess = () => resolve(solicitud.result)

    // Si es necesario, se inicia una transacción para cambio de versión.
    solicitud.onupgradeneeded = () => {

        const bd = solicitud.result

        // Como hay cambio de versión, borra el almacén si es que existe.
        if (bd.objectStoreNames.contains(ALMACEN_PELICULA)) {
            bd.deleteObjectStore(ALMACEN_PELICULA)
        }

        // Crea el almacén "PASATIEMPO" con el campo llave "PAS_ID".
       const almacenPelicula =
            bd.createObjectStore(ALMACEN_PELICULA, { keyPath: PEL_ID })

        // Crea un índice ordenado por el campo PAS_NOMBRE que no acepta duplicados.
        almacenPelicula.createIndex(INDICE_TITULO, PEL_TITULO)
    }

})
