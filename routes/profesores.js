const express = require('express');
const router = express.Router();
const{
    getProfesores,addProfesor, updateProfesor,
    updateEdadProfesor, deleteProfesor, getProfesor
} = require('../controllers/profesores');

router.get('/', getProfesores);
router.get('/:noPersonal', getProfesor);
router.post('/', addProfesor);
router.put('/:noPersonal', updateProfesor);
router.patch('/:noPersonal', updateEdadProfesor);
router.delete('/:noPersonal', deleteProfesor);

module.exports = router;