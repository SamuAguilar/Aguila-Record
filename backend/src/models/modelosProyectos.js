const { pool } = require('../config/dbConfig');

/**
 * Obtiene todos los proyectos que están marcados como activo (Portafolio Público).
 * Esta función se usa para obtener los proyectos que están visibles en el portafolio del sitio.
 * @returns {Promise<Array>} Lista de proyectos activos.
 */

const obtenerProyectosActivos = async () => {
    try {
        const [filas] = await pool.query(
            'SELECT id, titulo, descripcion_corta, tecnologias, imagen_url, url_demo FROM Proyectos WHERE activo = TRUE'
        );
        return filas;
    } catch (error) {
        console.error("Error en modelosProyectos.obtenerProyectosActivos:", error);
        throw new Error('Error de base de datos al obtener los proyectos activos.');
    }
};

/**
 * Obtiene TODOS los proyectos, incluyendo inactivos (uso Admin).
 * @returns {Promise<Array>} Lista completa de proyectoss
 */

const obtenerTodosLosProyectos = async () => {
    try {
        const [filas] = await pool.query(
            'SELECT id, titulo, descripcion_corta, activo, imagen_url, url_demo FROM Proyectos ORDER BY id DESC'
        );
        return filas;
    } catch (error) {
        console.error("Error en modelosProyectos.obtenerTodosLosProyectos:", error);
        throw new Error('Error de base de datos al obtener todos los proyectos.');
    }
};

/**
 * Crea un nuevo proyecto. (Ruta protegida para admin).
 * @param {Object} proyecto Datos del proyecto.
 * @returns {Promise<number>} El id del proyecto insertado
 */
const crearProyecto = async ({ titulo, descripcionCorta, tecnologias, imagenUrl, urlDemo }) => {
    const query = `
        INSERT INTO Proyectos 
        (titulo, descripcion_corta, tecnologias, imagen_url, url_demo) 
        VALUES (?, ?, ?, ?, ?)
    `;
    const valores = [titulo, descripcionCorta, tecnologias, imagenUrl, urlDemo];

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.insertId;
    } catch (error) {
        console.error("Error en modelosProyectos.crearProyecto:", error);
        throw new Error('Error de base de datos al crear el proyecto.');
    }
};

/**
 * Actualiza uno o más campos de un proyecto (uso Admin).
 * @param {number} id ID del proyecto.
 * @param {Object} datosActualizar Campos a actualizar (titulo, descripcionCorta, etc.).
 * @returns {Promise<number>} Número de filas afectadas.
 */
const actualizarProyecto = async (id, datosActualizar) => {
    const queryPartes = [];
    const valores = [];

    // Mapeo de campos de JS a DB
    if (datosActualizar.titulo !== undefined) { queryPartes.push('titulo = ?'); valores.push(datosActualizar.titulo); }
    if (datosActualizar.descripcionCorta !== undefined) { queryPartes.push('descripcion_corta = ?'); valores.push(datosActualizar.descripcionCorta); }
    if (datosActualizar.tecnologias !== undefined) { queryPartes.push('tecnologias = ?'); valores.push(datosActualizar.tecnologias); }
    if (datosActualizar.imagenUrl !== undefined) { queryPartes.push('imagen_url = ?'); valores.push(datosActualizar.imagenUrl); }
    if (datosActualizar.urlDemo !== undefined) { queryPartes.push('url_demo = ?'); valores.push(datosActualizar.urlDemo); }
    if (datosActualizar.activo !== undefined) { queryPartes.push('activo = ?'); valores.push(datosActualizar.activo); }

    if (queryPartes.length === 0) return 0; // Nada que actualizar

    const query = `UPDATE Proyectos SET ${queryPartes.join(', ')} WHERE id = ?`;
    valores.push(id);

    try {
        const [resultado] = await pool.query(query, valores);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modelosProyectos.actualizarProyecto:", error);
        throw new Error('Error de base de datos al actualizar el proyecto.');
    }
};

/**
 * Elimina un proyecto de la db (uso Admin)
 * @param {number} id ID del proyecto.
 * @returns {Promise<number>} Número de filas afectadas.
 */
const eliminarProyecto = async (id) => {
    try {
        const [resultado] = await pool.query('DELETE FROM Proyectos WHERE id = ?', [id]);
        return resultado.affectedRows;
    } catch (error) {
        console.error("Error en modelosProyectos.eliminarProyecto:", error);
        throw new Error('Error de base de datos al eliminar el proyecto.');
    }
};


module.exports = {
    obtenerProyectosActivos,
    obtenerTodosLosProyectos,
    crearProyecto,
    actualizarProyecto,
    eliminarProyecto,
};