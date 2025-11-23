const jwt = require('jsonwebtoken');

// Protege rutas que siempre requieren login. Devuelve 401 si el token falta o es inválido.

const protegerRuta = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Acceso denegado. No se proporcionó token o el formato es incorrecto.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET); 
        req.usuario = decodificado; 
        
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
             return res.status(401).json({ mensaje: 'Sesión expirada. Por favor, vuelve a iniciar sesión.' });
        }
        res.status(401).json({ mensaje: 'Token inválido o corrupto.' });
    }
};

// Permite rutas públicas o protegidas opcionalmente.
const protegerRutaOpcional = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    // Si el token no existe, continúa como invitado, no devuelve 401
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(); 
    }

    const token = authHeader.split(' ')[1];

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decodificado; 
        next();
    } catch (error) {
     // Ignora errores de token inválido o expirado y sigue como invitado
        next(); 
    }
};

// middleware Verifica que el usuario tenga un rol permitido

const verificarRol = (rolesPermitidos) => (req, res, next) => {
    if (!req.usuario || !req.usuario.rol) {
        return res.status(403).json({ mensaje: 'Acceso denegado. Rol no autorizado.' });
    }

    const rolUsuario = req.usuario.rol;

    if (rolesPermitidos.includes(rolUsuario)) {
        next();
    } else {
        res.status(403).json({ mensaje: 'Acceso denegado. Rol no autorizado.' });
    }
};


module.exports = {
    protegerRuta,
    protegerRutaOpcional, 
    verificarRol,
};