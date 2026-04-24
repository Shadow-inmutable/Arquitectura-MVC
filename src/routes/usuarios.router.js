const { Router } = require('express');
const userCtrl = require('../controllers/usuarios.controller');

const router = Router();

router.get('/', userCtrl.getAllUserController);
router.get('/:id', userCtrl.getUsuarioController);
router.post('/', userCtrl.createApiUserController);

module.exports = router;
