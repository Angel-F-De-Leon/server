CREATE TABLE ds_usuarios (
    id INT(11) NOT NULL AUTO_INCREMENT,
    nombre_completo VARCHAR(70) NOT NULL,
    correo VARCHAR(70) NOT NULL,
    nombre_usuario VARCHAR(50) NOT NULL,
    contrasena VARCHAR(70) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE ds_cartelera (
    id INT(11) NOT NULL AUTO_INCREMENT,
    nombre_pelicula VARCHAR(70) NOT NULL,
    cantidad INT NOT NULL,
    duracion VARCHAR(50) NOT NULL,
    img VARCHAR(180) NOT NULL,
    precio INT NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE ds_carrito (
    id INT(11) NOT NULL AUTO_INCREMENT,
    fk_pelicula INT NOT NULL,
    fk_nombre_cliente INT NOT NULL,
    cantidad INT NOT NULL,
    img VARCHAR(180) NOT NULL,
    precio INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (fk_pelicula) REFERENCES ds_cartelera(id),
    FOREIGN KEY (fk_nombre_cliente) REFERENCES ds_usuarios(id)
);
