const express = require('express');
const router = express.Router();
const controladorUsuarios = require('../controllers/controladorUsuarios');
const { protegerRuta, verificarRol } = require('../middleware/autenticacion');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configuración de almacenamiento para Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = 'public/uploads/perfiles';
        if (!fs.existsSync(uploadPath)){
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// Filtro de archivos 
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('No es un archivo de imagen válido'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // Límite 5MB
});

// Ruta para actualizar el perfil
router.put('/perfil', protegerRuta, upload.single('foto_perfil'), controladorUsuarios.actualizarPerfilUsuario);

router.put('/perfil', protegerRuta, controladorUsuarios.actualizarPerfilUsuario);

// Admin - gestión de Usuarios
router.get('/admin/todos', protegerRuta, verificarRol(['Administrador']), controladorUsuarios.obtenerUsuarios);
router.delete('/admin/:id', protegerRuta, verificarRol(['Administrador']), controladorUsuarios.eliminarUsuarioAdmin);
router.put('/admin/:id', protegerRuta, verificarRol(['Administrador']), controladorUsuarios.actualizarUsuarioAdmin);

module.exports = router;