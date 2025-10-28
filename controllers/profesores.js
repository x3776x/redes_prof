const { response } = require('express');
const {listar, obtenerPorNoPersonal, crear, actualizarPorNoPersonal, eliminarPorNoPersonal, actualizarEdadPorNoPersonal} = require('../services/profesores');

const getProfesores = async (req, res = response) => {
    try {
        const { page = 1, limit = 50 } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const {items, total} = await listar(skip, limit);
        res.json({ total, page: Number(page), limit: Number(limit), items });
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener profesores', error });
    }
};

const getProfesor = async (req, res = response) => {
    const { noPersonal } = req.params;
    try {
        const profesor = await obtenerPorNoPersonal(parseInt(noPersonal));
        if (!profesor) return res.status(404).json({ msg: 'Profesor no encontrado' });
        res.json(profesor);
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener profesor', error });
    }
};

const addProfesor = async (req, res = response) => {
    const { noPersonal, nombre, correo = 'ejemplo@example.com', edad =33} = req.body;
    try {
        const nuevoProfesor = await crear({ noPersonal, nombre, correo, edad });
        res.status(201).json({
            msg: `El profesor ${nombre} ha sido creado`,
            profesor: nuevoProfesor
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ msg: 'El numero de personal ya existe' });
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ msg: 'Datos inválidos', details: error.errors });
        }
        res.status(500).json({ msg: 'Error al crear el profesor', error });
    }
};


const updateProfesor = async (req, res = response) => {
    const { noPersonal } = req.params;
    const { nombre, correo, edad } = req.body;
    try {
        const updatedProfesor = await actualizarPorNoPersonal(parseInt(noPersonal), { nombre, correo, edad });
        if (!updatedProfesor) {
            return res.status(404).json({ msg: 'Profesor no encontrado' });
        }
        res.json({
            msg: `El profesor con numero de personal ${noPersonal} ha sido actualizado`,
            profesor: updatedProfesor
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ msg: 'Datos inválidos', details: error.errors });
        }
        res.status(500).json({ msg: 'Error al actualizar el profesor', error });
    }
};

const updateEdadProfesor = async (req, res = response) => {
    const { noPersonal } = req.params;
    const { edad } = req.body;
    try {
        const updatedProfesor = await actualizarEdadPorNoPersonal(parseInt(noPersonal), parseInt(edad))
        if (!updatedProfesor) {
            return res.status(404).json({ msg: 'Profesor no encontrado' });
        }
        res.json({
            msg: `El profesor con numero de personal ${noPersonal} ha sido actualizado`,
            profesor: updatedProfesor.nombre,
        });
    } catch (error) {
        res.status(500).json({ msg: 'Error al actualizar el profesor', error });
    }
};

const deleteProfesor = async (req, res = response) => {
    const { noPersonal } = req.params;
    if (!noPersonal) {
        return res.status(400).json({ msg: 'Numero de personal no valido' });
    }
    try {
        const deletedProfesor = await eliminarPorNoPersonal(parseInt(noPersonal));
        if (!deletedProfesor) {
            return res.status(404).json({ msg: 'Profesor no encontrado' });
        }
        res.status(200).json({
            msg: `El profesor con numero de personal ${noPersonal} ha sido eliminado`,
            profesor: deletedProfesor
        });
    } catch (error) {
        res.status(500).json({ msg: 'Error al eliminar el profesor', error });
    }
};

module.exports = {getProfesor, getProfesores, addProfesor,
                    updateEdadProfesor, updateProfesor, deleteProfesor}