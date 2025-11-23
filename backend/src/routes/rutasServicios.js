const express = require('express');
const router = express.Router();

// importar middleware de autenticación
const { protegerRuta, verificarRol } = require('../middleware/autenticacion');

// controlador de servicios
const controladorServicios = require('../controllers/controladorServicios'); 


// Rutas Públicas


// Obtiene solo los activos para el Cotizador
router.get('/', controladorServicios.obtenerServicios);


// Rutas Protegidas por Admin


// Obtiene todos los servicios (activos e inactivos) para la tabla de gestión
router.get(
    '/todos', 
    protegerRuta,                      
    verificarRol(['Administrador']),    
    controladorServicios.obtenerTodosLosServicios 
);


// POST /api/servicios/crear
router.post(
    '/crear', 
    protegerRuta,                      
    verificarRol(['Administrador']),   
    controladorServicios.crearServicio
);

// PUT /api/servicios/:id
router.put(
    '/:id', 
    protegerRuta, 
    verificarRol(['Administrador']), 
    controladorServicios.actualizarServicio
);

// DELETE /api/servicios/:id
router.delete(
    '/:id', 
    protegerRuta, 
    verificarRol(['Administrador']), 
    controladorServicios.eliminarServicio
);

module.exports = router;