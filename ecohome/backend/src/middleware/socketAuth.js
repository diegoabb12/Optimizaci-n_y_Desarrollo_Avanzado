const jwt = require('jsonwebtoken');

function socketAuth(socket, next) {

    const token =
        socket.handshake.auth &&
        socket.handshake.auth.token;

    if (!token) {

        console.log(
            '[Socket.IO] Conexión rechazada - Token requerido'
        );

        return next(
            new Error('Token requerido')
        );
    }

    try {

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        socket.user = decoded;

        console.log(
            `[Socket.IO] JWT válido - Usuario: ${decoded.username} - ID: ${decoded.id}`
        );

        next();

    } catch (error) {

        console.log(
            '[Socket.IO] Conexión rechazada - Token inválido o expirado'
        );

        return next(
            new Error('Token inválido o expirado')
        );
    }
}

module.exports = socketAuth;
