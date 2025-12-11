const Peliculas = require('../models/peliculas');


// GET todas las películas
const getPeliculas = async (req, res) => {
    try {
        const peliculas = await Peliculas.BuscarTodas();
        res.json(peliculas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET película por ID
const getPeliculasPorId = async (req, res) => {
    try {
        const pelicula = await Peliculas.peliculasPorId(req.params.id);

        if (!pelicula) {
            return res.status(404).json({ mensaje: "Película no encontrada" });
        }

        res.json(pelicula);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST crear película
const postcreatePelicula = async (req, res) => {
    try {
        const nuevoId = await Peliculas.createPelicula(req.body);
        res.status(201).json({
            mensaje: "Pelicula creada",
            id: nuevoId,
            datos: req.body
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear la película' });
    }
};

const putBorrarPelicula = async (req, res) => {
    try {
        const { id } = req.params;
        const filasAfectadas = await Peliculas.eliminarPorId(id);

        if (filasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'Película no encontrada para eliminar' });
        }

        res.json({ mensaje: 'Película eliminada correctamente' });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar');
    }
};


module.exports = {
    getPeliculas,
    getPeliculasPorId,
    postcreatePelicula,
    putBorrarPelicula
};
