const Carrito = require("../models/carrito");

const getCarrito = async (req, res) => {
    try {
        const carrito = await Carrito.mostrarCarrito();
        res.json(carrito);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getCarritoPorId = (req, res) => {
  const carrito = Carrito.carritoPorId(req.params.id);
  if (carrito) {
    res.json(carrito);
  } else {
    res.status(404).json({ mensaje: "No encontrado" });
  }
};

const postcreateCarrito = async (req, res) => {
    try {
        const nuevoId = await Carrito.createCarrito(req.body);
        res.status(201).json({
            mensaje: "carrito creada",
            id: nuevoId,
            datos: req.body
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear la carrito' });
    }
};

const putBorrarCarrito = async (req, res) => {
    try {
        const { id } = req.params;
        const filasAfectadas = await Carrito.eliminarPorId(id);

        if (filasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'carrito no encontrada para eliminar' });
        }

        res.json({ mensaje: 'carrito eliminada correctamente' });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar');
    }
};

module.exports = {
  getCarrito,
  getCarritoPorId,
  postcreateCarrito,
  putBorrarCarrito
};





