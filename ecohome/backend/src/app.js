require('dotenv').config();

const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');

const authRoutes =
require('./routes/auth.routes');

const productRoutes =
require('./routes/product.routes');

const configureSocket =
require('./socket');

const app = express();

app.use(
    cors({
        origin: 'http://192.168.0.208:5173',
        methods: [
            'GET',
            'POST',
            'PUT',
            'PATCH',
            'DELETE',
            'OPTIONS'
        ],
        allowedHeaders: [
            'Content-Type',
            'Authorization'
        ]
    })
);

app.use(express.json());


app.use(
    express.static(
        path.join(__dirname, 'public')
    )
);

app.get('/', (req, res) => {

    res.json({
        application: 'EcoHome Store API',
        status: 'OK',
        socketIO: 'enabled'
    });

});

app.use(
    '/auth',
    authRoutes
);

app.use(
    '/products',
    productRoutes
);

const PORT =
process.env.PORT || 3000;


const server =
http.createServer(app);


configureSocket(server);


server.listen(
    PORT,
    '0.0.0.0',
    () => {

        console.log(
            `EcoHome API + Socket.IO ejecutándose en puerto ${PORT}`
        );

    }
);
