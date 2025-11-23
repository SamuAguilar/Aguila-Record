const modeloUsuario = require('../models/modeloUsuario');
const bcrypt = require('bcrypt');
const saltRounds = 10;

// Actualizar perfil del usuario autenticado
const actualizarPerfilUsuario = async (req, res) => {
    const usuarioId = req.usuario.id;

    const { nombre, apellido, apodo, passwordActual, passwordNuevo } = req.body;

    const datosActualizar = {};

    if (nombre) datosActualizar.nombre = nombre;
    if (apellido) datosActualizar.apellido = apellido;
    if (apodo) datosActualizar.apodo = apodo;

    // Actualizar imagen de perfil
    if (req.file) {
        const rutaImagen = `/uploads/perfiles/${req.file.filename}`;
        datosActualizar.foto_perfil = rutaImagen;
    }

    try {
        // Manejo de Cambio de Contraseña
        if (passwordNuevo && passwordNuevo.trim() !== '') {
            if (!passwordActual) {
                return res.status(400).json({ mensaje: 'Debes ingresar tu contraseña actual para cambiarla.' });
            }
            if (passwordNuevo.length < 6) {
                return res.status(400).json({ mensaje: 'La nueva contraseña debe tener al menos 6 caracteres.' });
            }

            const usuarioActual = await modeloUsuario.buscarPorEmail(req.usuario.email);
            const esValido = await bcrypt.compare(passwordActual, usuarioActual.contrasena);

            if (!esValido) {
                return res.status(401).json({ mensaje: 'La contraseña actual es incorrecta.' });
            }

            const hash = await bcrypt.hash(passwordNuevo, saltRounds);
            datosActualizar.contrasena = hash;
        }

        // Guardar cambios en la base de datos
        await modeloUsuario.actualizarPerfil(usuarioId, datosActualizar);

        // Devolver usuario actualizado
        const usuarioActualizado = await modeloUsuario.buscarPorId(usuarioId);

        res.json({
            mensaje: 'Perfil actualizado correctamente.',
            usuario: usuarioActualizado
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error interno al actualizar el perfil.' });
    }
};

// Obtener todos los usuarios (admin)
const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await modeloUsuario.obtenerTodosLosUsuarios();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener usuarios.' });
    }
};

const eliminarUsuarioAdmin = async (req, res) => {
    const { id } = req.params;
    try {
        await modeloUsuario.eliminarUsuario(id);
        res.json({ mensaje: 'Usuario eliminado.' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar usuario.' });
    }
};

// Actualizar usuario por admin (puede cambiar email y rol)
const actualizarUsuarioAdmin = async (req, res) => {
    const { id } = req.params;
    const { nombre, apellido, email, rol } = req.body;

    const datosActualizar = { nombre, apellido, email, rol };

    try {
        await modeloUsuario.actualizarPerfil(id, datosActualizar);

        const usuarioActualizado = await modeloUsuario.buscarPorId(id);

        res.json({
            mensaje: 'Usuario actualizado por admin.',
            usuario: usuarioActualizado
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar.' });
    }
};

module.exports = {
    actualizarPerfilUsuario,
    obtenerUsuarios,
    eliminarUsuarioAdmin,
    actualizarUsuarioAdmin
};