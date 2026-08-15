const ProductModel =
    require('../models/product.model');

exports.getAll = async (req, res) => {

    try {

        const products =
            await ProductModel.getAll();

        res.status(200).json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};

exports.getById = async (req, res) => {

    try {

        const product =
            await ProductModel.getById(
                req.params.id
            );

        if (!product) {

            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json(product);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};

exports.create = async (req, res) => {

    try {

        const { name, price } = req.body;

        if (
            typeof name !== 'string' ||
            name.trim() === ''
        ) {

            return res.status(400).json({
                message:
                'El nombre del producto es obligatorio'
            });
        }

        if (
            price === undefined ||
            price === null ||
            price === '' ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {

            return res.status(400).json({
                message:
                'El precio debe ser numérico y mayor que 0'
            });
        }

        const product =
            await ProductModel.create(
                name.trim(),
                Number(price)
            );

        res.status(201).json(product);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};


exports.update = async (req, res) => {

    try {

        const { name, price } = req.body;

        if (
            name === undefined &&
            price === undefined
        ) {

            return res.status(400).json({
                message:
                'Debe enviar name o price para actualizar'
            });
        }

        if (
            name !== undefined &&
            (
                typeof name !== 'string' ||
                name.trim() === ''
            )
        ) {

            return res.status(400).json({
                message:
                'El nombre del producto no puede estar vacío'
            });
        }

        if (
            price !== undefined &&
            (
                price === null ||
                price === '' ||
                !Number.isFinite(Number(price)) ||
                Number(price) <= 0
            )
        ) {

            return res.status(400).json({
                message:
                'El precio debe ser numérico y mayor que 0'
            });
        }

        const product =
            await ProductModel.update(
                req.params.id,
                name !== undefined
                    ? name.trim()
                    : undefined,
                price !== undefined
                    ? Number(price)
                    : undefined
            );

        if (!product) {

            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json(product);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};


exports.delete = async (req, res) => {

    try {

        const product =
            await ProductModel.delete(
                req.params.id
            );

        if (!product) {

            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            message: 'Producto eliminado',
            product
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};
