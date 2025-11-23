const express = require('express');
const router = express.Router();

// Importar el middleware de seguridad
const { protegerRuta, verificarRol } = require('../middleware/autenticacion');

// Importar el controlador
const controladorProyectos = require('../controllers/controladorProyectos');

// ver proyectos activos
router.get('/', controladorProyectos.obtenerProyectos);


// RUTAS DE ADMINISTRADOR

// Obtener TODOS los proyectos, incluyendo inactivos (para el Panel Admin)
router.get(
    '/admin',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorProyectos.obtenerTodosLosProyectosAdmin
);

// Crea un nuevo proyecto
router.post(
    '/crear',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorProyectos.crearProyecto
);

// Actualizar un proyecto
router.put(
    '/:id',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorProyectos.actualizarProyecto
);

// Eliminar un proyecto
router.delete(
    '/:id',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorProyectos.eliminarProyecto
);


module.exports = router;