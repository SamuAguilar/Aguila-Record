const modelosSolicitudes = require('../models/modelosSolicitudes');

// Estados permitidos para solicitudes
const ESTADOS_VALIDOS = ['Pendiente', 'Contactado', 'En Proceso', 'Cerrado (Éxito)', 'Cerrado (Fallo)'];

// Crear nueva solicitud 
const crearSolicitud = async (req, res) => {
    const usuarioId = req.usuario ? req.usuario.id : null;

    const { telefono, serviciosSeleccionados, precioFinal } = req.body;

    // Validar campos obligatorios
    if (!telefono || !serviciosSeleccionados || !precioFinal) {
        return res.status(400).json({ mensaje: 'Faltan datos obligatorios (teléfono, servicios seleccionados o precio final).' });
    }

    if (!Array.isArray(serviciosSeleccionados) || serviciosSeleccionados.length === 0) {
        return res.status(400).json({ mensaje: 'Debe seleccionar al menos un servicio.' });
    }

    try {
        const nuevoId = await modelosSolicitudes.crearSolicitud({
            usuarioId,
            telefono,
            serviciosSeleccionados,
            precioFinal
        });

        res.status(201).json({
            mensaje: 'Solicitud enviada exitosamente. Pronto nos contactaremos contigo.',
            solicitudId: nuevoId
        });

    } catch (error) {
        console.error("Error en crearSolicitud:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al crear la solicitud.' });
    }
};

// Obtener todas las solicitudes (admin)
const obtenerSolicitudes = async (req, res) => {
    try {
        const solicitudes = await modelosSolicitudes.obtenerTodasLasSolicitudes();
        res.status(200).json(solicitudes);
    } catch (error) {
        console.error("Error en obtenerSolicitudes:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al obtener las solicitudes.' });
    }
};

// Actualizar estado de una solicitud (admin)
const actualizarEstadoSolicitud = async (req, res) => {
    const { id } = req.params;
    const { nuevoEstado } = req.body;

    // Validación de estado
    if (!nuevoEstado) {
        return res.status(400).json({ mensaje: 'El nuevo estado es obligatorio.' });
    }
    if (!ESTADOS_VALIDOS.includes(nuevoEstado)) {
        return res.status(400).json({
            mensaje: `Estado no válido. Estados permitidos: ${ESTADOS_VALIDOS.join(', ')}.`
        });
    }

    try {
        const exito = await modelosSolicitudes.actualizarEstado(id, nuevoEstado);

        if (exito) {
            res.status(200).json({ mensaje: `Estado de la solicitud ${id} actualizado a ${nuevoEstado}.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró la solicitud con ID ${id} para actualizar.` });
        }
    } catch (error) {
        console.error("Error en actualizarEstadoSolicitud:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al actualizar el estado.' });
    }
};

// Eliminar solicitud (admin)
const eliminarSolicitud = async (req, res) => {
    const { id } = req.params;

    try {
        const exito = await modelosSolicitudes.eliminarSolicitud(id);

        if (exito) {
            res.status(200).json({ mensaje: `Solicitud con ID ${id} eliminada correctamente.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró la solicitud con ID ${id} para eliminar.` });
        }
    } catch (error) {
        console.error("Error en eliminarSolicitud:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al eliminar la solicitud.' });
    }
};


// Obtener historial de solicitudes del usuario logeado
const obtenerSolicitudesUsuario = async (req, res) => {
    const usuarioId = req.usuario.id;

    try {
        const solicitudes = await modelosSolicitudes.obtenerSolicitudesPorUsuario(usuarioId);
        res.status(200).json(solicitudes);
    } catch (error) {
        console.error("Error en obtenerSolicitudesUsuario:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al obtener el historial de solicitudes.' });
    }
};


module.exports = {
    crearSolicitud,
    obtenerSolicitudes,
    actualizarEstadoSolicitud,
    eliminarSolicitud,
    obtenerSolicitudesUsuario
};