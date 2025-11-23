const { pool } = require('../config/dbConfig');

// FUNCIONES DE BUSQUEDA Y CREACIÓN


/**
 * Busca un usuario por su email
 * @param {string} email
 * @returns {Promise<Object|null>}
 */
const buscarPorEmail = async (email) => {
    try {
        const [filas] = await pool.query('SELECT * FROM Usuarios WHERE email = ?', [email]);
        return filas.length > 0 ? filas[0] : null;
    } catch (error) {
        console.error("Error en modeloUsuario.buscarPorEmail:", error);
        throw new Error('Error de base de datos al buscar usuario.');
    }
};

/**
 * cRrea un nuevo usuario
 * @param {Object} datos
 * @returns {Promise<number>} id del usuario creado
 */
const crearUsuario = async ({ nombre, apellido, apodo, email, contrasenaHash, tokenVerificacion }) => {
    const query = `
        INSERT INTO Usuarios 
        (nombre, apellido, apodo, email, contrasena, token_verificacion, verificado, intentos_fallidos, tiempo_bloqueo) 
        VALUES (?, ?, ?, ?, ?, ?, FALSE, 0, NULL)
    `;
    const valores = [nombre, apellido, apodo, email, contrasenaHash, tokenVerificacion];

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.insertId;
    } catch (error) {
        console.error("Error en modeloUsuario.crearUsuario:", error);
        throw new Error('Error de base de datos al crear el usuario.');
    }
};

// Obtiene la información pública de un usuario por su id
const buscarPorId = async (id) => {
    try {
        const [filas] = await pool.query(
            'SELECT id, nombre, apellido, apodo, email, rol, verificado, foto_perfil FROM Usuarios WHERE id = ?',
            [id]
        );
        return filas.length > 0 ? filas[0] : null;
    } catch (error) {
        console.error("Error en modeloUsuario.buscarPorId:", error);
        throw new Error('Error de base de datos al buscar por ID.');
    }
};


//ACTUALIZACIÓN DE PERFIL

/**
 * Actualiza campos del perfil del usuario.
 * @returns {Promise<number>} Cantidad de filas afectadas.
 */
const actualizarPerfil = async (id, datos) => {
    const queryPartes = [];
    const valores = [];

    if (datos.nombre !== undefined) { queryPartes.push('nombre = ?'); valores.push(datos.nombre); }
    if (datos.apellido !== undefined) { queryPartes.push('apellido = ?'); valores.push(datos.apellido); }
    if (datos.apodo !== undefined) { queryPartes.push('apodo = ?'); valores.push(datos.apodo); }
    if (datos.foto_perfil !== undefined) { queryPartes.push('foto_perfil = ?'); valores.push(datos.foto_perfil); }
    if (datos.contrasena !== undefined) { queryPartes.push('contrasena = ?'); valores.push(datos.contrasena); }
    if (datos.email !== undefined) { queryPartes.push('email = ?'); valores.push(datos.email); }
    if (datos.rol !== undefined) { queryPartes.push('rol = ?'); valores.push(datos.rol); }

    if (queryPartes.length === 0) return 0;

    const query = `UPDATE Usuarios SET ${queryPartes.join(', ')} WHERE id = ?`;
    valores.push(id);

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.actualizarPerfil:", error);
        throw new Error('Error al actualizar el perfil en base de datos.');
    }
};




// VERIFICACIÓN DE CUENTA


const buscarPorTokenVerificacion = async (token) => {
    try {
        const [filas] = await pool.query(
            'SELECT id, nombre FROM Usuarios WHERE token_verificacion = ? AND verificado = FALSE',
            [token]
        );
        return filas.length > 0 ? filas[0] : null;
    } catch (error) {
        console.error("Error en modeloUsuario.buscarPorTokenVerificacion:", error);
        throw new Error('Error de base de datos al buscar token de verificación.');
    }
};

const activarCuenta = async (id) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Usuarios SET verificado = TRUE, token_verificacion = NULL WHERE id = ?',
            [id]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.activarCuenta:", error);
        throw new Error('Error de base de datos al activar la cuenta.');
    }
};



// RECUPERACIÓN DE CONTRASEÑA


const guardarTokenRecuperacion = async (id, token, expiracion) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Usuarios SET token_recuperacion = ?, expiracion_recuperacion = ? WHERE id = ?',
            [token, expiracion, id]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.guardarTokenRecuperacion:", error);
        throw new Error('Error de base de datos al guardar token de recuperación.');
    }
};

const buscarPorTokenRecuperacion = async (token) => {
    try {
        const [filas] = await pool.query(
            'SELECT id, nombre FROM Usuarios WHERE token_recuperacion = ? AND expiracion_recuperacion > NOW()',
            [token]
        );
        return filas.length > 0 ? filas[0] : null;
    } catch (error) {
        console.error("Error en modeloUsuario.buscarPorTokenRecuperacion:", error);
        throw new Error('Error de base de datos al buscar token de recuperación.');
    }
};

const actualizarContrasena = async (token, nuevaContrasenaHash) => {
    try {
        const [resultado] = await pool.query(
            `UPDATE Usuarios 
             SET contrasena = ?, token_recuperacion = NULL, expiracion_recuperacion = NULL 
             WHERE token_recuperacion = ?`,
            [nuevaContrasenaHash, token]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.actualizarContrasena:", error);
        throw new Error('Error de base de datos al actualizar la contraseña.');
    }
};


// FUNCIONES DE SEGURIDAD (BLOQUEO DE CUENTA)


const incrementarIntentos = async (email) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Usuarios SET intentos_fallidos = intentos_fallidos + 1 WHERE email = ?',
            [email]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.incrementarIntentos:", error);
        throw new Error('Error de base de datos al incrementar intentos.');
    }
};

const bloquearCuenta = async (email, tiempoBloqueo) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Usuarios SET intentos_fallidos = 0, tiempo_bloqueo = ? WHERE email = ?',
            [tiempoBloqueo, email]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.bloquearCuenta:", error);
        throw new Error('Error de base de datos al bloquear la cuenta.');
    }
};

const restablecerIntentos = async (email) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Usuarios SET intentos_fallidos = 0, tiempo_bloqueo = NULL WHERE email = ?',
            [email]
        );
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modeloUsuario.restablecerIntentos:", error);
        throw new Error('Error de base de datos al restablecer intentos.');
    }
};


// GESTIÓN DE USUARIOS (ADMIN)


const obtenerTodosLosUsuarios = async () => {
    try {
        // Excluir contraseña por seguridad
        const [filas] = await pool.query('SELECT id, nombre, apellido, apodo, email, rol, verificado, fecha_registro FROM Usuarios ORDER BY fecha_registro DESC');
        return filas;
    } catch (error) {
        console.error("Error obtenerTodosLosUsuarios:", error);
        throw new Error('Error al obtener usuarios.');
    }
};

const eliminarUsuario = async (id) => {
    try {
        const [resultado] = await pool.query('DELETE FROM Usuarios WHERE id = ?', [id]);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error eliminarUsuario:", error);
        throw new Error('Error al eliminar usuario.');
    }
};

module.exports = {
    buscarPorEmail,
    crearUsuario,
    buscarPorId,
    actualizarPerfil,
    buscarPorTokenVerificacion,
    activarCuenta,
    guardarTokenRecuperacion,
    buscarPorTokenRecuperacion,
    actualizarContrasena,
    incrementarIntentos,
    bloquearCuenta,
    restablecerIntentos,
    obtenerTodosLosUsuarios,
    eliminarUsuario
};
