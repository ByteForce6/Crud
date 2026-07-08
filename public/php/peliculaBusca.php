<?php

require_once __DIR__ . "/Bd.php";
require_once __DIR__ . "/TABLA_PELICULA.php";

/**
 * @return false | array{
 *   PEL_ID: string,
 *   PEL_TITULO: string,
 *   PEL_MODIFICACION: int,
 *   PEL_ELIMINADO: int
 *  }
 */
function peliculaBusca(string $id): false|array
{
    $bd = Bd::pdo();
    $stmt = $bd->prepare("SELECT * FROM PELICULA WHERE PEL_ID = :PEL_ID");
    $stmt->execute([":PEL_ID" => $id]);
    $modelo = $stmt->fetch(PDO::FETCH_ASSOC);
    return $modelo;
}
