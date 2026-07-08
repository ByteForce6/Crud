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
function peliculaAgrega(array $modelo)
{
    $bd = Bd::pdo();
    $stmt = $bd->prepare(
        "INSERT INTO PELICULA (
    PEL_ID, PEL_TITULO, PEL_GENERO, PEL_DURACION, PEL_MODIFICACION, PEL_ELIMINADO
   ) values (
    :PEL_ID, :PEL_TITULO, :PEL_GENERO, :PEL_DURACION, :PEL_MODIFICACION, :PEL_ELIMINADO
   )"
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
