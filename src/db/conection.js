const mysql = require('mysql2/promise');


const pool = mysql.createPool({
  host: 'localhost',
  port: 3306, 
  user: 'root',
  password: '2005',
  database: 'cinema',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función para verificar la conexión
async function verificarConexion() {
  try {
    const connection = await pool.getConnection();
    console.log('onexión a la base de datos exitosa.');
    connection.release(); 
  } catch (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  }
}

verificarConexion();

module.exports = pool;
