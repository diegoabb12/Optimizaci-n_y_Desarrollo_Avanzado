function authorizeRole(...allowedRoles) {

    return (req, res, next) => {

        if (!req.user) {

            return res.status(401).json({
                message: 'Usuario no autenticado'
            });
        }

        if (
            !allowedRoles.includes(req.user.role)
        ) {

            return res.status(403).json({
                message:
                'No tiene permisos para realizar esta operación'
            });
        }

        next();
    };
}

module.exports = authorizeRole;

