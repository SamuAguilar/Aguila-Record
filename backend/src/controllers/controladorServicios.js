const modelosServicios = require('../models/modelosServicios');

// Obtener todos los servicios activos 
const obtenerServicios = async (req, res) => {
    try {
        const servicios = await modelosServicios.obtenerServiciosActivos();
        res.status(200).json(servicios);
    } catch (error) {
        console.error("Error en obtenerServicios:", error);
        res.status(500).json({ mensaje: 'Error al obtener los servicios.' });
    }
};

// Obtener todos los servicios incluyendo inactivos (admin)
const obtenerTodosLosServicios = async (req, res) => {
    try {
        const servicios = await modelosServicios.obtenerTodosLosServicios();
        res.status(200).json(servicios);
    } catch (error) {
        console.error("Error en obtenerTodosLosServicios:", error);
        res.status(500).json({ mensaje: 'Error al obtener todos los servicios para el administrador.' });
    }
};

// Crear un nuevo servicio (admin)
const crearServicio = async (req, res) => {
    const { nombre, descripcion, precio } = req.body;

    // Validar campos obligatorios
    if (!nombre || !precio || isNaN(parseFloat(precio))) {
        return res.status(400).json({ mensaje: 'Nombre y Precio válidos son obligatorios para crear un servicio.' });
    }

    try {
        const nuevoId = await modelosServicios.crearServicio({
            nombre,
            descripcion,
            precio: parseFloat(precio)
        });

        res.status(201).json({
            mensaje: 'Servicio creado exitosamente.',
            id: nuevoId
        });

    } catch (error) {
        console.error("Error en crearServicio:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al crear el servicio.' });
    }
};

// Actualizar servicio existente (admin)
const actualizarServicio = async (req, res) => {
    const { id } = req.params;
    const datosActualizar = req.body;

    try {
        const filasAfectadas = await modelosServicios.actualizarServicio(id, datosActualizar);

        if (filasAfectadas > 0) {
            res.status(200).json({ mensaje: `Servicio con ID ${id} actualizado correctamente.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró el servicio con ID ${id} para actualizar.` });
        }
    } catch (error) {
        console.error("Error en actualizarServicio:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al actualizar el servicio.' });
    }
};

// Eliminar servicio existente (admin)
const eliminarServicio = async (req, res) => {
    const { id } = req.params;

    try {
        const filasAfectadas = await modelosServicios.eliminarServicio(id);

        if (filasAfectadas > 0) {
            res.status(200).json({ mensaje: `Servicio con ID ${id} eliminado correctamente.` });
        } else {
            res.status(404).json({ mensaje: `No se encontró el servicio con ID ${id} para eliminar.` });
        }
    } catch (error) {
        console.error("Error en eliminarServicio:", error);
        res.status(500).json({ mensaje: 'Error interno del servidor al eliminar el servicio.' });
    }
};


module.exports = {
    obtenerServicios,
    crearServicio,
    actualizarServicio,
    eliminarServicio,
    obtenerTodosLosServicios,
};