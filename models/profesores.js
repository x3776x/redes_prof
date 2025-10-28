const { Schema, model } = require('mongoose');

const ProfesoresSchema = Schema({
    noPersonal: {
        type: Number,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    correo: {
        type: String,
        required: true
    },
    edad: {
        type: Number
    }
});

module.exports = model('Profesor', ProfesoresSchema);