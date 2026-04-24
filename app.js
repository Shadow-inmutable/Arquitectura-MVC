const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config/config');
const bodyParser = require('body-parser');
const usuarioController = require('./src/controllers/usuarios.controller');
// ACA LLAMAMOS A LAS RUTAS DE LOS DEMAS COMPONENTES
const usuariosRouter = require('./src/routes/usuarios.router');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// ACA USAMOS LAS RUTAS DE LOS DEMAS COMPONENTES
app.use('/api/v1/usuarios', usuariosRouter);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

// Rutas
app.get('/', (req, res) => res.render('index'));
app.get('/usuarios', usuarioController.usuarioController.listaUsuarios);
app.get('/usuarios/:id/editar', usuarioController.usuarioController.editarUsuarioForm);
app.post('/usuarios', usuarioController.usuarioController.crearUsuario);
app.post('/usuarios/:id/editar', usuarioController.usuarioController.actualizarUsuario);
app.post('/usuarios/:id/eliminar', usuarioController.usuarioController.eliminarUsuario);

// Manejador de errores básico
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).send('Error interno del servidor. Revisa la consola.');
});

app.listen(config.port, () => {
  console.log(`API corriendo en http://localhost:${config.port}/`);
});