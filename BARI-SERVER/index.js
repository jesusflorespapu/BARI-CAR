const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Pool de conexiones a MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

// Ruta Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API REST conectada a MySQL' });
});

// GET: Obtener vehículos desde la base de datos real
app.get('/api/vehiculos', async (req, res) => {
  try {
    const [filas] = await db.query('SELECT * FROM vehiculos ORDER BY id DESC');
    res.json({
      exito: true,
      total: filas.length,
      datos: filas
    });
  } catch (error) {
    res.status(500).json({ exito: false, mensaje: 'Error al consultar la BD', error: error.message });
  }
});

// POST: Registrar un nuevo vehículo en la base de datos real
app.post('/api/vehiculos', async (req, res) => {
  const { marca, modelo, anio, precio, kilometraje, imagen, vendedor_id } = req.body;

  if (!marca || !modelo || !precio) {
    return res.status(400).json({ exito: false, mensaje: 'Marca, modelo y precio son requeridos' });
  }

  try {
    const sql = `INSERT INTO vehiculos (marca, modelo, anio, precio, kilometraje, imagen, vendedor_id) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const valores = [
      marca,
      modelo,
      anio || 2024,
      precio,
      kilometraje || 0,
      imagen || 'https://via.placeholder.com/300x200?text=Sin+Imagen',
      vendedor_id || 1
    ];

    const [resultado] = await db.query(sql, valores);

    res.status(201).json({
      exito: true,
      mensaje: 'Vehículo guardado en MySQL',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ exito: false, mensaje: 'Error al insertar en la BD', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});