const express = require('express');
const controller = require('../controllers/incidenciasController');

const router = express.Router();

router.get('/', controller.listar);
router.get('/:id', controller.obtenerPorId);
router.post('/', controller.crear);
router.put('/:id', controller.actualizar);

module.exports = router;
