const express = require('express');
const router = express.Router();

// Importar los controladores de autenticación
const { 
    registrarUsuario, 
    iniciarSesion, 
    verificarCuenta, 
    solicitarRecuperacion, 
    restablecerContrasena 
} = require('../controllers/controladorAuth'); 


// RUTAS PRINCIPALES

// Registro de nuevos usuarios
router.post('/registrar', registrarUsuario);

// Inicio de sesión
router.post('/iniciar-sesion', iniciarSesion);


// RUTAS DE VERIFICACIÓN Y RECUPERACIÓN


// verificar cuenta desde el enlace del email
router.get('/verificar-cuenta/:token', verificarCuenta);

// solicitar recuperación, se envía email con enlace

router.post('/solicitar-recuperacion', solicitarRecuperacion);

// restablecer contraseña (token + nueva contraseña)

router.post('/restablecer-contrasena', restablecerContrasena);


module.exports = router;