const express = require('express');
const router = express.Router();


const controladorSolicitudes = require('../controllers/controladorSolicitudes');
const { protegerRuta, verificarRol, protegerRutaOpcional } = require('../middleware/autenticacion');


// Ruta para crear una solicitud (cotizador)


router.post('/crear', protegerRutaOpcional, controladorSolicitudes.crearSolicitud);



// Rutas para la Gestión de Leads (Admin)

// Lista todas la solicitudes
router.get(
    '/',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorSolicitudes.obtenerSolicitudes
);

// Actualiza el estado de una solicitud
router.put(
    '/estado/:id',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorSolicitudes.actualizarEstadoSolicitud
);

// Elimina una solicitud
router.delete(
    '/:id',
    protegerRuta,
    verificarRol(['Administrador']),
    controladorSolicitudes.eliminarSolicitud
);


// Ruta para Historial de Solicitudes

router.get(
    '/usuario',
    protegerRuta,
    controladorSolicitudes.obtenerSolicitudesUsuario
);


module.exports = router;