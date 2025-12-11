
const pool = require('../db/conection');

async function mostrarCarrito() {
  try {
    const [rows] = await pool.execute('SELECT * FROM carrito');
    return rows; 
  } catch (error) {
    console.error('Error al obtener las carrito:', error.message);
    throw error;
  }
}


async function carritoPorId(id) {
  try {
    const [rows] = await pool.execute('SELECT * FROM carrito WHERE id_pelicula = ?', [id]);
    return rows[0]; // Devuelve la primera coincidencia
  } catch (error) {
    console.error('Error al obtener carrito por ID:', error.message);
    throw error;
  }
}


const createCarrito = async (datos) => {
  const sql = 'INSERT INTO carrito (pelicula, nombreCliente, precio, cantidad, fk_id_usuario, fk_id_cartelera) VALUES (?, ?, ?, ?, ?, ?)';
  const {result} = await pool.query(sql, [datos.pelicula, datos.nombreCliente, datos.precio, datos.cantidad, datos.fk_id_usuario, datos.fk_id_cartelera]);
  return result;
};

const eliminarPorId = async (id)=>{
    const sql = 'DELETE FROM carrito WHERE id_pelicula = ?';
    const [result] = await pool.query(sql, [id]);
    return result.affectedRows; 
};

module.exports = {
  mostrarCarrito,
  carritoPorId,
  createCarrito,
  eliminarPorId
};
