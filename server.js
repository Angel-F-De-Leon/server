const app = require('./app')
const port = 3020;

const { verificarConexion } = require('./src/config/database');

app.listen(port, () => {
  console.log(`el puerto del servidor es ${port}`);
  // verificarConexion();
});