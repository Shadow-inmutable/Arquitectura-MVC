import { pool } from '../../db/mysql.js';

export const getUsuarios = async () => {
    const [rows] = await pool.query('SELECT * FROM usuarios');
    return rows;
};

export const createUsuario = async (usuario) => {
    const { nombre, email } = usuario;

    const [result] = await pool.query(
        'INSERT INTO usuarios(nombre, email) VALUES (?, ?)',
        [nombre, email]
    );

    return result;
};