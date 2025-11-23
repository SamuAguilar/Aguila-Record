const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto'); 
const modeloUsuario = require('../models/modeloUsuario'); 
const { enviarCorreoVerificacion, enviarCorreoRecuperacion } = require('../utils/controladorEmail'); 

const saltRounds = 10;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRACION = process.env.JWT_EXPIRACION;

const LIMITE_FALLOS = 5;
const TIEMPO_BLOQUEO_MINUTOS = 15; 
const TIEMPO_EXPIRACION_RECUPERACION_MINUTOS = 60; 

// generar token JWT
const generarToken = (usuario) => {
    return jwt.sign(
        { id: usuario.id, email: usuario.email, rol: usuario.rol }, 
        JWT_SECRET, 
        { expiresIn: JWT_EXPIRACION }
    );
};

// Registrar un nuevo usuario
const registrarUsuario = async (req, res) => {
    const { nombre, apellido, apodo, email, password } = req.body; 

    if (!email || !password || !nombre || !apellido) {
        return res.status(400).json({ mensaje: 'Faltan campos obligatorios.' });
    }
    if (password.length < 6) {
        return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 6 caracteres.' });
    }

    try {
        const usuarioExistente = await modeloUsuario.buscarPorEmail(email);
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'El email ya está registrado.' });
        }

        const contrasenaHash = await bcrypt.hash(password, saltRounds);
        const tokenVerificacion = crypto.randomBytes(32).toString('hex');

        const nuevoId = await modeloUsuario.crearUsuario({ 
            nombre, apellido, apodo, email, contrasenaHash, tokenVerificacion 
        });
        
        // Enviar correo de verificación en segundo plano
        enviarCorreoVerificacion(email, nombre, tokenVerificacion)
            .catch(e => console.error("Error enviando email background:", e));

        res.status(201).json({ 
            mensaje: '¡Registro exitoso! Se ha enviado un correo de verificación a tu cuenta.' 
        });

    } catch (error) {
        console.error('Error en registrarUsuario:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
};

const iniciarSesion = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ mensaje: 'Email y contraseña obligatorios.' });
    }

    try {
        const usuario = await modeloUsuario.buscarPorEmail(email);

        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas.' });
        }
        
        // Verificar si la cuenta está bloqueada
        if (usuario.tiempo_bloqueo && new Date(usuario.tiempo_bloqueo) > new Date()) {
            const msRestantes = new Date(usuario.tiempo_bloqueo) - new Date();
            const minutos = Math.ceil(msRestantes / 60000);
            return res.status(403).json({ 
                mensaje: `Cuenta bloqueada. Intenta en ${minutos} minutos.`,
                bloqueado: true,
                minutosRestantes: minutos
            });
        }

        // Verificar contraseña
        const esValido = await bcrypt.compare(password, usuario.contrasena);

        if (!esValido) {
            await modeloUsuario.incrementarIntentos(email);
            if ((usuario.intentos_fallidos || 0) + 1 >= LIMITE_FALLOS) {
                const finBloqueo = new Date();
                finBloqueo.setMinutes(finBloqueo.getMinutes() + TIEMPO_BLOQUEO_MINUTOS);
                await modeloUsuario.bloquearCuenta(email, finBloqueo);
                
                return res.status(403).json({ 
                    mensaje: `Has superado los intentos permitidos. Cuenta bloqueada por ${TIEMPO_BLOQUEO_MINUTOS} minutos.`,
                    bloqueado: true,
                    minutosRestantes: TIEMPO_BLOQUEO_MINUTOS
                });
            }
            return res.status(401).json({ mensaje: 'Credenciales inválidas.' });
        }

        // Restablecer intentos fallidos si corresponde
        if (usuario.intentos_fallidos > 0 || usuario.tiempo_bloqueo) {
            await modeloUsuario.restablecerIntentos(email);
        }
        
        const token = generarToken(usuario);
        
        // Preparar datos del usuario para la respuesta
        const usuarioData = {
            id: usuario.id,
            email: usuario.email,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            apodo: usuario.apodo,       
            foto_perfil: usuario.foto_perfil, 
            rol: usuario.rol,
            verificado: usuario.verificado
        };

        res.status(200).json({ token, usuario: usuarioData, mensaje: 'Bienvenido.' });

    } catch (error) {
        console.error('Error en iniciarSesion:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor.' });
    }
};

// Verificar cuenta mediante token
const verificarCuenta = async (req, res) => {
    const { token } = req.params;
    try {
        const usuario = await modeloUsuario.buscarPorTokenVerificacion(token);
        if (!usuario) {
            return res.status(400).json({ mensaje: 'Token inválido o cuenta ya verificada.' });
        }
        await modeloUsuario.activarCuenta(usuario.id);
        res.status(200).json({ mensaje: 'Cuenta verificada correctamente.', email: usuario.email });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al verificar cuenta.' });
    }
};

// Solicitar recuperación de contraseña
const solicitarRecuperacion = async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ mensaje: 'Email requerido.' });

    try {
        const usuario = await modeloUsuario.buscarPorEmail(email);
        if (!usuario) {
            return res.status(200).json({ mensaje: 'Si el email existe, recibirás instrucciones.' });
        }

        const token = crypto.randomBytes(32).toString('hex');
        const expiracion = new Date();
        expiracion.setMinutes(expiracion.getMinutes() + TIEMPO_EXPIRACION_RECUPERACION_MINUTOS);

        await modeloUsuario.guardarTokenRecuperacion(usuario.id, token, expiracion);
        
        enviarCorreoRecuperacion(email, usuario.nombre, token).catch(e => console.error("Fallo email recup:", e));

        res.status(200).json({ mensaje: 'Si el email existe, recibirás instrucciones.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error del servidor.' });
    }
};

// Restablecer contraseña mediante token
const restablecerContrasena = async (req, res) => {
    const { token } = req.params;
    const { nuevaContrasena } = req.body; 

    if (!token || !nuevaContrasena) {
        return res.status(400).json({ mensaje: 'Faltan datos.' });
    }

    try {
        const usuario = await modeloUsuario.buscarPorTokenRecuperacion(token);
        if (!usuario) {
            return res.status(400).json({ mensaje: 'Enlace inválido o expirado.' });
        }

        const hash = await bcrypt.hash(nuevaContrasena, saltRounds);
        await modeloUsuario.actualizarContrasena(token, hash);

        res.status(200).json({ mensaje: 'Contraseña actualizada correctamente.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar contraseña.' });
    }
};

module.exports = {
    registrarUsuario,
    iniciarSesion,
    verificarCuenta,
    solicitarRecuperacion,
    restablecerContrasena
};