const Profesor = require('../models/profesores');

const listar = async({ skip = 0, limit = 50 })=>{
    const [items, total] = await Promise.all([
    Profesor.find().skip(skip).limit(limit), Profesor.countDocuments() ]);
  return { items, total };
}


const obtenerPorNoPersonal = async(noPersonal) =>{
  return await Profesor.findOne({ noPersonal }).lean();
}

const crear = async(data) =>{
  const est = new Profesor(data);
  return await est.save();
}

const actualizarPorNoPersonal = async(noPersonal, data) =>{
  return await Profesor.findOneAndUpdate({ noPersonal }, { $set: data }, { new: true, runValidators: true });
}

const actualizarEdadPorNoPersonal = async(noPersonal, edad) =>{
  return await Profesor.findOneAndUpdate({ noPersonal }, { $set: {edad} }, { new: true, runValidators: true });
}

const eliminarPorNoPersonal = async (noPersonal) =>{
  return await Profesor.findOneAndDelete({ noPersonal });
}

module.exports = { listar, obtenerPorNoPersonal, crear, actualizarPorNoPersonal, eliminarPorNoPersonal, actualizarEdadPorNoPersonal };
