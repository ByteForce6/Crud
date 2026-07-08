<?php

require_once __DIR__ . "/Bd.php";
require_once __DIR__ . "/TABLA_PELICULA.php";

/**
 * @param array{
 *   PEL_ID: string,
 *   PEL_TITULO: string,
 *   PEL_GENERO: string,
 *   PEL_DURACION: int,
 *   PEL_MODIFICACION: int,
 *   PEL_ELIMINADO: int
 *  } $modelo
 */
function peliculaModifica(array $modelo)
{
    $bd = Bd::pdo();
    $stmt = $bd->prepare(
        "UPDATE PELICULA
   SET
    PEL_TITULO = :PEL_TITULO,
    PEL_GENERO = :PEL_GENERO,
    PEL_DURACION = :PEL_DURACION,
    PEL_MODIFICACION = :PEL_MODIFICACION,
    PEL_ELIMINADO = :PEL_ELIMINADO
   WHERE
    PEL_ID = :PEL_ID"
    );
    $stmt->execute([
        ":PEL_ID" => $modelo[PEL_ID],
        ":PEL_TITULO" => $modelo[PEL_TITULO],
        ":PEL_GENERO" => $modelo[PEL_GENERO],
        ":PEL_DURACION" => $modelo[PEL_DURACION],
        ":PEL_MODIFICACION" => $modelo[PEL_MODIFICACION],
        ":PEL_ELIMINADO" => $modelo[PEL_ELIMINADO],
    ]);
}
