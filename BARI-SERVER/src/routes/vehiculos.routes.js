const { Router } = require('express');
const { getVehiculos } = require('../controllers/vehiculos.controller');

const router = Router();
router.get('/', getVehiculos);

module.exports = router;