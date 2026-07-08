<?php

require_once __DIR__ . "/lib/BAD_REQUEST.php";
require_once __DIR__ . "/lib/ProblemDetailsException.php";
require_once __DIR__ . "/TABLA_PELICULA.php";

function validaPelicula($objeto)
{
    if (!isset($objeto->PEL_ELIMINADO) || !is_int($objeto->PEL_ELIMINADO))
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "El campo eliminado debe ser entero.",
            "type" => "/errores/eliminadoincorrecto.html",
        ]);

    if (
        !isset($objeto->PEL_ID)
        || !is_string($objeto->PEL_ID)
        || $objeto->PEL_ID === ""
    )
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "El id debe ser texto que no esté en blanco.",
            "type" => "/errores/idincorrecto.html",
        ]);

    if (!isset($objeto->PEL_MODIFICACION) || !is_int($objeto->PEL_MODIFICACION))
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "La modificacion debe ser número.",
            "type" => "/errores/modificacionincorrecta.html",
        ]);

    if (
        !isset($objeto->PEL_TITULO)
        || !is_string($objeto->PEL_TITULO)
        || $objeto->PEL_TITULO === ""
    )
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "El título debe ser texto que no esté en blanco.",
            "type" => "/errores/tituloincorrecto.html",
        ]);

    if (
        !isset($objeto->PEL_GENERO)
        || !is_string($objeto->PEL_GENERO)
        || $objeto->PEL_GENERO === ""
    )
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "El género debe ser texto que no esté en blanco.",
            "type" => "/errores/generoincorrecto.html",
        ]);

    if (!isset($objeto->PEL_DURACION) || !is_int($objeto->PEL_DURACION))
        throw new ProblemDetailsException([
            "status" => BAD_REQUEST,
            "title" => "La duración debe ser número.",
            "type" => "/errores/duracionincorrecta.html",
        ]);

    return [
        PEL_ELIMINADO => $objeto->PEL_ELIMINADO,
        PEL_ID => $objeto->PEL_ID,
        PEL_TITULO => $objeto->PEL_TITULO,
        PEL_GENERO => $objeto->PEL_GENERO,
        PEL_DURACION => $objeto->PEL_DURACION,
        PEL_MODIFICACION => $objeto->PEL_MODIFICACION,
    ];
}
