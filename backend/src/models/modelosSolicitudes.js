const { pool } = require('../config/dbConfig');

/**
 * Registra una nueva solicitud/cotización generada por un usuario o invitado (CRUD - C)
 * @param {Object} datosSolicitud
 * @param {number|null} datosSolicitud.usuarioId id del usuario o null si es invitado
 * @param {string} datosSolicitud.telefono Teléfono de contacto
 * @param {Array} datosSolicitud.serviciosSeleccionados Lista de servicios seleccionados
 * @param {number} datosSolicitud.precioFinal Precio final calculad
 * @returns {Promise<number>} id de la solicitud creada
 */
const crearSolicitud = async ({ usuarioId, telefono, serviciosSeleccionados, precioFinal }) => {
    const serviciosParaGuardar = serviciosSeleccionados || [];
    const serviciosJsonString = JSON.stringify(serviciosParaGuardar);

    const query = `
        INSERT INTO Solicitudes 
        (usuario_id, telefono, servicios_json, precio_final, estado, fecha_solicitud) 
        VALUES (?, ?, ?, ?, 'Pendiente', NOW())
    `;
    const valores = [usuarioId, telefono, serviciosJsonString, precioFinal];

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.insertId;
    } catch (error) {
        console.error("Error en modelosSolicitudes.crearSolicitud:", error);
        throw new Error('Error de base de datos al registrar la solicitud.');
    }
};

/**
 * Obtiene todas las solicitudes, ordenadas por fecha (Vista Admin). (CRUD - R)
 * Incluye email del usuario mediante JOIN.
 * @returns {Promise<Array>} Lista de solicitudes.
 */
const obtenerTodasLasSolicitudes = async () => {
    try {
        const query = `
            SELECT 
                s.*, 
                u.email 
            FROM Solicitudes s
            LEFT JOIN Usuarios u ON s.usuario_id = u.id
            ORDER BY s.fecha_solicitud DESC
        `;
        const [filas] = await pool.query(query);
        return filas;
    } catch (error) {
        console.error("Error en modelosSolicitudes.obtenerTodasLasSolicitudes:", error);
        throw new Error('Error de base de datos al obtener todas las solicitudes.');
    }
};

/**
 * Actualiza el estado de una solicitud (CRUD - U)
 * @param {number} id id de la solicitud.
 * @param {string} nuevoEstado Nuevo estado
 * @returns {Promise<boolean>} True si se actualizó una fila
 */
const actualizarEstado = async (id, nuevoEstado) => {
    try {
        const [resultado] = await pool.query(
            'UPDATE Solicitudes SET estado = ? WHERE id = ?',
            [nuevoEstado, id]
        );
        return resultado.affectedRows > 0;
    } catch (error) {
        console.error("Error en modelosSolicitudes.actualizarEstado:", error);
        throw new Error('Error de base de datos al actualizar el estado de la solicitud.');
    }
};

/**
 * Elimina una solicitud (CRUD - D)
 * @param {number} id id de la solicitud
 * @returns {Promise<boolean>} True si se eliminó una fila.
 */
const eliminarSolicitud = async (id) => {
    try {
        const [resultado] = await pool.query('DELETE FROM Solicitudes WHERE id = ?', [id]);
        return resultado.affectedRows > 0;
    } catch (error) {
        console.error("Error en modelosSolicitudes.eliminarSolicitud:", error);
        throw new Error('Error de base de datos al eliminar la solicitud.');
    }
};

/**
 * obtiene todas las solicitudes generadas por un usuario especifico
 * usado en el historial del usuario logueado
 * @param {number} usuarioId id del usuario
 * @returns {Promise<Array>} solicitudes del usuario.
 */
const obtenerSolicitudesPorUsuario = async (usuarioId) => {
    try {
        const query = `
            SELECT s.*
            FROM Solicitudes s
            WHERE s.usuario_id = ?
            ORDER BY s.fecha_solicitud DESC
        `;
        const [filas] = await pool.query(query, [usuarioId]);
        return filas;
    } catch (error) {
        console.error("Error en modelosSolicitudes.obtenerSolicitudesPorUsuario:", error);
        throw new Error('Error de base de datos al obtener el historial de solicitudes.');
    }
};


module.exports = {
    crearSolicitud,
    obtenerTodasLasSolicitudes,
    actualizarEstado,
    eliminarSolicitud,
    obtenerSolicitudesPorUsuario,
};