const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

exports.signup = async (req, res) => {

    try {

        const {
            username,
            email,
            password,
            role
        } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'username, email y password son obligatorios'
            });
        }

        const existingUser =
            await UserModel.findByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                message: 'El correo ya está registrado'
            });
        }

        const passwordHash =
            await bcrypt.hash(password, 10);

        const user =
            await UserModel.create(
                username,
                email,
                passwordHash,
                role || 'cliente'
            );

        res.status(201).json({
            message: 'Usuario creado',
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};
exports.login = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'email y password son obligatorios'
            });
        }

        const user =
            await UserModel.findByEmail(email);

        if (!user) {
            return res.status(401).json({
                message: 'Credenciales incorrectas'
            });
        }

        const validPassword =
            await bcrypt.compare(
                password,
                user.password_hash
            );

        if (!validPassword) {
            return res.status(401).json({
                message: 'Credenciales incorrectas'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.json({
            message: 'Login correcto',
            token
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Error interno'
        });
    }
};

