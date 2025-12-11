const express = require("express");
const router = express.Router();

const carritoController = require("../controllers/carrito.controller");

// Mostrar todo el carrito
router.get("/", carritoController.getCarrito);

router.get('/api/carrito',carritoController.getCarrito)

router.get('/api/carrito/:id',carritoController.getCarritoPorId)

router.post('/api/carrito', carritoController.postcreateCarrito);

router.delete('/api/carrito/:id', carritoController.putBorrarCarrito);


module.exports = router;
