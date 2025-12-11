const express = require ('express');
const router = express.Router();

const peliculasController = require('../controllers/peliculas.controller');

router.get('/',peliculasController.getPeliculas);

router.get('/api/peliculas',peliculasController.getPeliculas);

router.get('/api/peliculas/:id',peliculasController.getPeliculasPorId);

router.post('/api/peliculas', peliculasController.postcreatePelicula);

router.delete('/api/peliculas/:id', peliculasController.putBorrarPelicula);

module.exports = router;