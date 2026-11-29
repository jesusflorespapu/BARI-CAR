const db = require('../config/db');

const getVehiculos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM vehiculos');
    const DEFAULT_IMG = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600';

    const formatted = rows.map(car => ({
      id: car.id,
      name: car.nombre,
      category: car.categoria,
      image: car.imagen ? car.imagen : DEFAULT_IMG,
      price: car.precio,
      transmission: car.transmision,
      seats: car.asientos,
      rating: car.rating || 5.0
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getVehiculos };