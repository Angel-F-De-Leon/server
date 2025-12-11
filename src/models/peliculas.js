const express = require('express');
const pool = require('../db/conection');

// Obtener todas las películas
async function BuscarTodas() {
  try {
    const [rows] = await pool.execute('SELECT * FROM cartelera');
    return rows; 
  } catch (error) {
    console.error('Error al obtener las películas:', error.message);
    throw error;
  }
}

// Obtener una película por ID
async function peliculasPorId(id) {
  try {
    const [rows] = await pool.execute('SELECT * FROM cartelera WHERE id_cartelera = ?', [id]);
    return rows[0]; // Devuelve la primera coincidencia
  } catch (error) {
    console.error('Error al obtener película por ID:', error.message);
    throw error;
  }
}

// Crear una nueva película
const createPelicula = async (datos) => {
  const sql = 'INSERT INTO cartelera (nombre, cantidad, genero, duracion, img, precio) VALUES (?, ?, ?, ?, ?, ?)';
  const {result} = await pool.query(sql, [datos.nombre, datos.cantidad, datos.genero, datos.duracion, datos.img, datos.precio]);
  return result;
};

const eliminarPorId = async (id)=>{
    const sql = 'DELETE FROM cartelera WHERE id_cartelera = ?';
    const [result] = await pool.query(sql, [id]);
    return result.affectedRows; 
};



module.exports = {
  BuscarTodas,
  peliculasPorId,
  createPelicula,
  eliminarPorId
};


