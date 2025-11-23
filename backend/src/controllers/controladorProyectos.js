const modelosProyectos = require('../models/modelosProyectos');

// Obtener todos los proyectos activos | ruta publica
const obtenerProyectos = async (req, res) => {
    try {
        const proyectos = await modelosProyectos.obtenerProyectosActivos();
        res.status(200).json(proyectos);
    } catch (error) {
        console.error("Error en obtenerProyectos:", error);
        res.status(500).json({ mensaje: 'Error al obtener los proyectos.' });
    }
};

// Obtener todos los proyectos, incluyendo inactivos (admin)

const obtenerTodosLosProyectosAdmin = async (req, res) => {
    try {
        const proyectos = await modelosProyectos.obtenerTodosLosProyectos();
        res.status(200).json(proyectos);
    } catch (error) {
        console.error("Error en obtenerTodosLosProyectosAdmin:", error);
        res.status(500).json({ mensaje: 'Error al obtener todos los proyectos para administración.' });
    }
};

// Crear un nuevo proyecto (admin)
const crearProyecto = async (req, res) => {
    const { titulo, descripcionCorta, tecnologias, imagenUrl, urlDemo } = req.body;

    // Validar campos obligatorios
    if (!titulo || !descripcionCorta || !tecnologias) {
        return res.status(400).json({ mensaje: 'Título, descripción corta y tecnologías son obligatorios.' });
    }

    try {
        const nuevoId = await modelosProyectos.crearProyecto({
            titulo,
            descripcionCorta,
            tecnologias,
            imagenUrl,
            urlDemo
        });

        res.status(201).json({
            mensaje: 'Proyecto creado exitosamente.',
            proyectoId: nuevoId,
            titulo: titulo
        });

    } catch (error) {
        console.error("Error en crearProyecto:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al crear el proyecto.' });
    }
};

// Actualizar proyecto existente (admin)
const actualizarProyecto = async (req, res) => {
    const { id } = req.params;
    const datosActualizar = req.body;


    try {
        const filasAfectadas = await modelosProyectos.actualizarProyecto(id, datosActualizar);

        if (filasAfectadas > 0) {
            res.status(200).json({ mensaje: `Proyecto con ID ${id} actualizado correctamente.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró el proyecto con ID ${id} para actualizar.` });
        }
    } catch (error) {
        console.error("Error en actualizarProyecto:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al actualizar el proyecto.' });
    }
};

// Eliminar proyecto existente (admin)
const eliminarProyecto = async (req, res) => {
    const { id } = req.params;

    try {
        const filasAfectadas = await modelosProyectos.eliminarProyecto(id);

        if (filasAfectadas > 0) {
            res.status(200).json({ mensaje: `Proyecto con ID ${id} eliminado correctamente.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró el proyecto con ID ${id} para eliminar.` });
        }
    } catch (error) {
        console.error("Error en eliminarProyecto:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al eliminar el proyecto.' });
    }
};


module.exports = {
    obtenerProyectos,
    obtenerTodosLosProyectosAdmin,
    crearProyecto,
    actualizarProyecto,
    eliminarProyecto,
};