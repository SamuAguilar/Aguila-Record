const { pool } = require('../config/dbConfig');

/**
 * Obtiene todos los servicios activos.
 * Usado por el cotizador en el Front.
 * @returns {Promise<Array>} Lista de servicios activos.
 */
const obtenerServiciosActivos = async () => {
    try {
        const [filas] = await pool.query('SELECT id, nombre, descripcion, precio FROM Servicios WHERE activo = TRUE');
        return filas;
    } catch (error) {
        console.error("Error en modelosServicios.obtenerServiciosActivos:", error);
        throw new Error('Error de base de datos al obtener los servicios activos.');
    }
};

/**
 * Obtiene todos los servicios, incluidos los inactivos (uso admin).
 * @returns {Promise<Array>} Lista de servicios.
 */
const obtenerTodosLosServicios = async () => {
    try {
        const [filas] = await pool.query('SELECT * FROM Servicios');
        return filas;
    } catch (error) {
        console.error("Error en modelosServicios.obtenerTodosLosServicios:", error);
        throw new Error('Error de base de datos al obtener todos los servicios.');
    }
};
// =========================================================================================

/**
 * Crea un nuevo servicio (ruta protegida para admin)
 * @param {Object} servicio Datos del servicio
 * @param {string} servicio.nombre
 * @param {string} servicio.descripcion
 * @param {number} servicio.precio
 * @returns {Promise<number>} id del servicio creado
 */
const crearServicio = async ({ nombre, descripcion, precio }) => {
    const query = `
        INSERT INTO Servicios 
        (nombre, descripcion, precio) 
        VALUES (?, ?, ?)
    `;
    const valores = [nombre, descripcion, precio];

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.insertId;
    } catch (error) {
        console.error("Error en modelosServicios.crearServicio:", error);
        throw new Error('Error de base de datos al crear el servicio.');
    }
};

/**
 * Actualiza un servicio existente (CRUD - U).
 * @param {number} id ID del servicio.
 * @param {Object} datosActualizar Campos a actualizar
 * @param {string} [datosActualizar.nombre]
 * @param {string} [datosActualizar.descripcion]
 * @param {number} [datosActualizar.precio]
 * @param {boolean} [datosActualizar.activo]
 * @returns {Promise<number>} numero de filas afectadas
 */
const actualizarServicio = async (id, { nombre, descripcion, precio, activo }) => {
    const queryPartes = [];
    const valores = [];

    if (nombre !== undefined) { queryPartes.push('nombre = ?'); valores.push(nombre); }
    if (descripcion !== undefined) { queryPartes.push('descripcion = ?'); valores.push(descripcion); }
    if (precio !== undefined) { queryPartes.push('precio = ?'); valores.push(precio); }
    if (activo !== undefined) { queryPartes.push('activo = ?'); valores.push(activo); }

    if (queryPartes.length === 0) return 0;

    const query = `UPDATE Servicios SET ${queryPartes.join(', ')} WHERE id = ?`;
    valores.push(id);

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modelosServicios.actualizarServicio:", error);
        throw new Error('Error de base de datos al actualizar el servicio.');
    }
};

/**
 * Elimina un servicio por id (CRUD - D).
 * @param {number} id id del servicio.
 * @returns {Promise<number>} Número de filas afectadas
 */
const eliminarServicio = async (id) => {
    try {
        const [resultado] = await pool.query('DELETE FROM Servicios WHERE id = ?', [id]);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modelosServicios.eliminarServicio:", error);
        throw new Error('Error de base de datos al eliminar el servicio.');
    }
};

module.exports = {
    obtenerServiciosActivos,
    crearServicio,
    actualizarServicio,
    eliminarServicio,
    obtenerTodosLosServicios,
};