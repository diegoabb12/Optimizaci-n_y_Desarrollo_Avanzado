import {
    useEffect,
    useState,
    useRef
} from 'react';

import { io } from 'socket.io-client';


function Chat({
    token,
    onLogout
}) {

    const [socket, setSocket] =
        useState(null);

    const [messages, setMessages] =
        useState([]);

    const [message, setMessage] =
        useState('');

    const [status, setStatus] =
        useState('Conectando...');

    const messagesEndRef =
        useRef(null);


    useEffect(
        () => {

            const newSocket =
                io(
                    'http://192.168.0.208:3000',
                    {
                        auth: {
                            token
                        }
                    }
                );


            newSocket.on(
                'connect',
                () => {

                    setStatus(
                        'Conectado'
                    );

                }
            );


            newSocket.on(
                'message-history',
                (history) => {

                    setMessages(
                        history
                    );

                }
            );


            newSocket.on(
                'new-message',
                (newMessage) => {

                    setMessages(
                        previousMessages => [
                            ...previousMessages,
                            newMessage
                        ]
                    );

                }
            );


            newSocket.on(
                'connect_error',
                (error) => {

                    setStatus(
                        `Error: ${error.message}`
                    );

                }
            );


            newSocket.on(
                'disconnect',
                () => {

                    setStatus(
                        'Desconectado'
                    );

                }
            );


            setSocket(
                newSocket
            );


            return () => {

                newSocket.disconnect();

            };

        },
        [token]
    );


    useEffect(
        () => {

            messagesEndRef.current
            ?.scrollIntoView({
                behavior: 'smooth'
            });

        },
        [messages]
    );


    const sendMessage = () => {

        const text =
            message.trim();


        if (
            !text ||
            !socket ||
            !socket.connected
        ) {

            return;

        }


        socket.emit(
            'new-message',
            {
                text
            }
        );


        setMessage('');

    };


    const handleKeyDown =
    (event) => {

        if (
            event.key === 'Enter'
        ) {

            sendMessage();

        }

    };


    return (

        <div className="chat-page">

            <div className="chat-header">

                <div>

                    <h1>
                        EcoHome Store
                    </h1>

                    <span>
                        Chat Interno 
                    </span>

                </div>


                <div className="chat-actions">

                    <span className="connection-status">

                        Estado: {status}

                    </span>

                    <button
                        className="logout-button"
                        onClick={onLogout}
                    >

                        Cerrar sesión

                    </button>

                </div>

            </div>


            <div className="chat-body">

                {
                    messages.length === 0
                    ? (

                        <div className="empty-chat">

                            No existen mensajes
                            almacenados.

                        </div>

                    )
                    : (

                        messages.map(
                            (item) => (

                                <div
                                    className="chat-message"
                                    key={item.id}
                                >

                                    <strong>
                                        {item.username}
                                    </strong>

                                    <p>
                                        {item.text}
                                    </p>

                                    <small>

                                        {
                                            new Date(
                                                item.createdAt ||
                                                item.created_at
                                            )
                                            .toLocaleString()
                                        }

                                    </small>

                                </div>

                            )
                        )

                    )
                }


                <div
                    ref={messagesEndRef}
                />

            </div>


            <div className="chat-input">

                <input
                    type="text"
                    placeholder="Escriba un mensaje..."
                    value={message}
                    onChange={
                        (event) =>
                        setMessage(
                            event.target.value
                        )
                    }
                    onKeyDown={
                        handleKeyDown
                    }
                />


                <button
                    onClick={sendMessage}
                >

                    Enviar

                </button>

            </div>

        </div>

    );

}

export default Chat;
