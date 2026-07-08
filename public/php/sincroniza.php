<?php

require_once __DIR__ . "/lib/manejaErrores.php";
require_once __DIR__ . "/lib/recibeJson.php";
require_once __DIR__ . "/lib/devuelveJson.php";
require_once __DIR__ . "/TABLA_PELICULA.php";
require_once __DIR__ . "/validaPelicula.php";
require_once __DIR__ . "/peliculaAgrega.php";
require_once __DIR__ . "/peliculaBusca.php";
require_once __DIR__ . "/peliculaConsultaNoEliminados.php";
require_once __DIR__ . "/peliculaModifica.php";

$lista = recibeJson();

if (!is_array($lista)) {
    $lista = [];
}

foreach ($lista as $modelo) {
    $modeloEnElCliente = validaPelicula($modelo);
    $modeloEnElServidor = peliculaBusca($modeloEnElCliente[PEL_ID]);

    if ($modeloEnElServidor === false) {

        /* CONFLICTO: El modelo no ha estado en el servidor.
    * AGREGARLO solamente si no está eliminado. */
        if ($modeloEnElCliente[PEL_ELIMINADO] === 0) {
            peliculaAgrega($modeloEnElCliente);
        }
    } elseif (
        $modeloEnElServidor[PEL_ELIMINADO] === 0
        && $modeloEnElCliente[PEL_ELIMINADO] === 1
    ) {

        /* CONFLICTO: El registro está en el servidor, donde no se ha eliminado, pero
    * ha sido eliminado en el client.
    * Gana el cliente, porque optamos por no revivir lo eliminado. */
        peliculaModifica($modeloEnElCliente);
    } else if (
        $modeloEnElCliente[PEL_ELIMINADO] === 0
        && $modeloEnElServidor[PEL_ELIMINADO] === 0
    ) {

        /* CONFLICTO: Registros en el servidor y en el cliente. Pueden ser
    * diferentes.
    * GANA FECHA MÁS GRANDE. Cuando gana el servidor, no se hace nada. */
        if (
            $modeloEnElCliente[PEL_MODIFICACION] >
            $modeloEnElServidor[PEL_MODIFICACION]
        ) {
            // La versión del cliente es más nueva y prevalece.
            peliculaModifica($modeloEnElCliente);
        }
    }
}

$lista = peliculaConsultaNoEliminados();

devuelveJson($lista);
