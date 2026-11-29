const express = require('express');
const mysql = require('mysql2/promise'); // Conector de MySQL
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// 1. Configurar la conexión a phpMyAdmin / MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Usuario por defecto en XAMPP
  password: '',      // Contraseña por defecto en XAMPP (vacía)
  database: 'concesionaria_db'
});

// 2. MAPEO EN EL GET (De "year" en MySQL a "año" en JSON)
app.get('/api/vehiculos', async (req, res) => {
  try {
    // Aquí ocurre la magia del mapeo: SELECT year AS año
    const [filas] = await pool.query(`
      SELECT 
        id, 
        marca, 
        modelo, 
        anio AS año, 
        precio, 
        kilometraje, 
        imagen 
      FROM vehiculos
    `);

    res.json({
      exito: true,
      total: filas.length,
      datos: filas
    });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

// 3. MAPEO EN EL POST (Recibe "año" y lo guarda en la columna "year")
app.post('/api/vehiculos', async (req, res) => {
  try {
    const { marca, modelo, año, precio, kilometraje, imagen, vendedor_id } = req.body;

    const query = `
      INSERT INTO vehiculos (marca, modelo, anio, precio, kilometraje, imagen, vendedor_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [resultado] = await pool.query(query, [
      marca, 
      modelo, 
      año, // Recibe 'año' de la app y lo guarda en la columna 'anio'
      precio, 
      kilometraje || 0, 
      imagen, 
      vendedor_id || 1
    ]);

    res.status(201).json({
      exito: true,
      mensaje: 'Vehículo guardado en la base de datos real',
      idInsertado: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor con MySQL activo en http://localhost:${PORT}`);
});