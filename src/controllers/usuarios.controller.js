const Usuarios = require('../models/usuario');


const getUsuarios = async (req, res) => {
    try {
        const usuario = await Usuarios.BuscarTodosUsuarios();
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getUsuarioPorId = (req,res) => {
    const usuario = Usuarios.usuariosPorId(req.params.id);
    if (usuario){
        res.json(usuario);
    }else{
        res.status(404).jason({mensage:"no encontraso"})
    }
}

const postcreateUsuario = async (req, res) => {
    try {
        const nuevoId = await Usuarios.createUsuario(req.body);
        res.status(201).json({
            mensaje: "Usuario creada",
            id: nuevoId,
            datos: req.body
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear la usuario' });
    }
};

const putBorrarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const filasAfectadas = await Usuarios.eliminarPorId(id);

        if (filasAfectadas === 0) {
            return res.status(404).json({ mensaje: 'usuario no encontrada para eliminar' });
        }

        res.json({ mensaje: 'usuario eliminada correctamente' });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar');
    }
};

module.exports = {
    getUsuarioPorId,
    getUsuarios,
    postcreateUsuario,
    putBorrarUsuario
};