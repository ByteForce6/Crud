<?php

class Bd
{

    private static ?PDO $pdo = null;

    static function pdo(): PDO
    {
        if (self::$pdo === null) {
            self::$pdo = new PDO(
                // cadena de conexión
                "sqlite:" . __DIR__ . "/sincro.db",
                // usuario
                null,
                // contraseña
                null,
                // Opciones: pdos no persistentes y lanza excepciones.
                [PDO::ATTR_PERSISTENT => false, PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
            );

            self::$pdo->exec(
                'CREATE TABLE IF NOT EXISTS PELICULA (
      PEL_ID TEXT NOT NULL,
      PEL_TITULO TEXT NOT NULL,
      PEL_GENERO TEXT NOT NULL,
      PEL_DURACION INTEGER NOT NULL,
      PEL_MODIFICACION INTEGER NOT NULL,
      PEL_ELIMINADO INTEGER NOT NULL,
      CONSTRAINT PEL_PK
       PRIMARY KEY(PEL_ID),
      CONSTRAINT PEL_ID_NV
       CHECK(LENGTH(PEL_ID) > 0),
      CONSTRAINT PEL_TITULO_NV
       CHECK(LENGTH(PEL_TITULO) > 0)
     )'
            );
        }

        return self::$pdo;
    }
}
