const express = require('express');
const pool = require('../db/conection');

async function BuscarTodosUsuarios() {
  try {
    const [rows] = await pool.execute('SELECT * FROM usuario');
    return rows; 
  } catch (error) {
    console.error('Error al obtener las usuarios:', error.message);
    throw error;
  }
}

async function usuariosPorId(id) {
  try {
    const [rows] = await pool.execute('SELECT * FROM usuario WHERE id_usuario = ?', [id]);
    return rows[0]; // Devuelve la primera coincidencia
  } catch (error) {
    console.error('Error al obtener usuario por ID:', error.message);
    throw error;
  }
}

const createUsuario = async (datos) => {
  const sql = 'INSERT INTO usuario (nombre,correo,user,password) VALUES (?, ?, ?, ?)';
  const {result} = await pool.query(sql, [datos.nombre, datos.correo, datos.user, datos.password]);
  return result;
};

const eliminarPorId = async (id)=>{
    const sql = 'DELETE FROM usuario WHERE id_usuario= ?';
    const [result] = await pool.query(sql, [id]);
    return result.affectedRows; 
};
    

module.exports={
    BuscarTodosUsuarios,
    usuariosPorId,
    createUsuario,
    eliminarPorId
}