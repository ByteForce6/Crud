<?php

require_once __DIR__ . "/Bd.php";
require_once __DIR__ . "/TABLA_PELICULA.php";

/**
 * @return array{
 *   PEL_ID: string,
 *   PEL_TITULO: string,
 *   PEL_MODIFICACION: int,
 *   PEL_ELIMINADO: int
 *  }[]
 */
function peliculaConsultaNoEliminados()
{
    $bd = Bd::pdo();
    $stmt = $bd->query(
        "SELECT * FROM PELICULA WHERE PEL_ELIMINADO = 0 ORDER BY PEL_TITULO"
    );
    $lista = $stmt->fetchAll(PDO::FETCH_ASSOC);
    return $lista;
}
