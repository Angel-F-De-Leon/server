const express = require ('express');
const router = express.Router();

const usuariosController = require('../controllers/usuarios.controller');

router.get('/',usuariosController.getUsuarios);

router.get('/api/usuario',usuariosController.getUsuarios)

router.get('/api/usuario/:id',usuariosController.getUsuarioPorId)

router.post('/api/usuario',usuariosController.postcreateUsuario)

router.delete('/api/usuario/:id', usuariosController.putBorrarUsuario);

module.exports = router;