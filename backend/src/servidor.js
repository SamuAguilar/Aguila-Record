// Cargo las variables de entorno (.env) para que funcionen las claves secretas
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path'); 
const { conectarDB } = require('./config/dbConfig');

// IMPORTARCION DE RUTAS
const rutasAuth = require('./routes/rutasAuth'); 
const rutasServicios = require('./routes/rutasServicios');
const rutasSolicitudes = require('./routes/rutasSolicitudes'); 
const rutasProyectos = require('./routes/rutasProyectos'); 
const rutasChat = require('./routes/chat'); 
const rutasUsuarios = require('./routes/rutasUsuarios'); 

// Inicializo la app de Express
const app = express();
const PORT = process.env.PORT || 4000;

// Intento conectar a la base de datos MySQL
conectarDB();

// Middlewares Globales
app.use(cors()); 
app.use(express.json()); 

// ARCHIVOS ESTÁTICOS 
// Carpeta pública para mostrar las fotos de perfil subidas
app.use(express.static(path.join(__dirname, '../public')));

// Rutas de la Aplicación
app.use('/api/auth', rutasAuth);
app.use('/api/servicios', rutasServicios);
app.use('/api/solicitudes', rutasSolicitudes);
app.use('/api/proyectos', rutasProyectos);
app.use('/api/chat', rutasChat); 
app.use('/api/usuarios', rutasUsuarios); 

// Ruta para verificar que el servidor responde
app.get('/api/estado', (req, res) => {
  res.json({ mensaje: 'API de Águila Récords activa y funcionando' });
});

// Inicia y escucha el servidor
app.listen(PORT, () => {
  console.log(`Servidor Express escuchando en http://localhost:${PORT}`);
});