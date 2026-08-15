const { Server } =
require('socket.io');

const socketAuth =
require('./middleware/socketAuth');

const MessageModel =
require('./models/message.model');


function configureSocket(server) {

    const io =
    new Server(
        server,
        {
            cors: {
                origin: '*',
                methods: [
                    'GET',
                    'POST'
                ]
            }
        }
    );


    io.use(socketAuth);


    io.on(
        'connection',
        async (socket) => {

            console.log(
                `[Socket.IO] Usuario conectado: ${socket.user.username} - ID: ${socket.user.id} - Socket: ${socket.id}`
            );


            try {

                const history =
                    await MessageModel.getLastTen();


                socket.emit(
                    'message-history',
                    history
                );


                console.log(
                    `[Socket.IO] Historial enviado a ${socket.user.username} - ${history.length} mensajes`
                );

            } catch (error) {

                console.error(
                    '[Socket.IO] Error consultando historial:',
                    error
                );

            }


            socket.on(
                'new-message',
                async (data) => {

                    try {

                        const text =
                            data.text &&
                            data.text.trim();


                        if (!text) {

                            socket.emit(
                                'message-error',
                                {
                                    message:
                                    'El mensaje no puede estar vacío'
                                }
                            );

                            return;
                        }


                        console.log(
                            `[Socket.IO] Mensaje recibido de ${socket.user.username}: ${text}`
                        );


                        const savedMessage =
                            await MessageModel.create(
                                socket.user.id,
                                text
                            );


                        console.log(
                            `[Socket.IO] Mensaje almacenado en PostgreSQL - ID: ${savedMessage.id}`
                        );


                        io.emit(
                            'new-message',
                            {
                                id:
                                    savedMessage.id,

                                userId:
                                    socket.user.id,

                                username:
                                    socket.user.username,

                                text:
                                    savedMessage.text,

                                createdAt:
                                    savedMessage.created_at
                            }
                        );


                    } catch (error) {

                        console.error(
                            '[Socket.IO] Error almacenando mensaje:',
                            error
                        );


                        socket.emit(
                            'message-error',
                            {
                                message:
                                'No fue posible almacenar el mensaje'
                            }
                        );

                    }

                }
            );


            socket.on(
                'disconnect',
                (reason) => {

                    console.log(
                        `[Socket.IO] Usuario desconectado: ${socket.user.username} - Socket: ${socket.id} - Motivo: ${reason}`
                    );

                }
            );

        }
    );


    return io;
}


module.exports =
configureSocket;
