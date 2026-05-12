// routes/pedidosRoutes.js
const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidosController');

router.get('/', pedidosController.listar);
router.get('/:id', pedidosController.buscar);
router.post('/', pedidosController.criar);

module.exports = router;
