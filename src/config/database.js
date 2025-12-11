// const mysql = require('mysql2');

// require('dotenv').config();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_DATABASE,
//   port: process.env.DB_PORT || 3306,

//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// }).promise();

// const verificarConexion = async () => {
//     try {
//         console.log('Conexión a la base de datos exitosa.');
//         const connection = await pool.getConnection();
//         console.log('Base de datos conectada');
//         connection.release();
//     } catch (error) {
//         console.error('Error al conectar a la base de datos:', error.message);
//     }
// }

// module.exports = { 
//     pool, 
//     verificarConexion 
// };
