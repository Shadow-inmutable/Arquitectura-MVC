const pool = require('../../db/mysql');

async function findAllUserRepository() {
  const [rows] = await pool.query('SELECT * FROM usuarios ORDER BY id DESC');
  return rows;
}

async function findUserByIdRepository(id) {
  const [rows] = await pool.query('SELECT * FROM usuarios WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createUserRepository(usuario) {
  const { nombre, correo, telefono } = usuario;
  const [result] = await pool.query(
    'INSERT INTO usuarios (nombre, correo, telefono) VALUES (?, ?, ?)',
    [nombre, correo, telefono]
  );
  return result;
}

async function updateUserRepository(id, usuario) {
  const { nombre, correo, telefono } = usuario;
  const [result] = await pool.query(
    'UPDATE usuarios SET nombre = ?, correo = ?, telefono = ? WHERE id = ?',
    [nombre, correo, telefono, id]
  );
  return result;
}

async function deleteUserRepository(id) {
  const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
  return result;
}

module.exports = {
  findAllUserRepository,
  findUserByIdRepository,
  createUserRepository,
  updateUserRepository,
  deleteUserRepository,
};


