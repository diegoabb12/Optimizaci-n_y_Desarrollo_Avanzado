const express = require('express');

const router = express.Router();

const controller =
    require('../controllers/product.controller');

const authJWT =
    require('../middleware/authJWT');

const authorizeRole =
    require('../middleware/authorizeRole');
Consulta:
router.get(
    '/',
    authJWT,
    controller.getAll
);

router.get(
    '/:id',
    authJWT,
    controller.getById
);
router.post(
    '/',
    authJWT,
    authorizeRole('admin'),
    controller.create
);

router.patch(
    '/:id',
    authJWT,
    authorizeRole('admin'),
    controller.update
);

router.put(
    '/:id',
    authJWT,
    authorizeRole('admin'),
    controller.update
);

router.delete(
    '/:id',
    authJWT,
    authorizeRole('admin'),
    controller.delete
);

module.exports = router;

