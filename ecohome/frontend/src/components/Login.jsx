import { useState } from 'react';

function Login({ onLogin }) {

    const [email, setEmail] =
        useState('');

    const [password, setPassword] =
        useState('');

    const [error, setError] =
        useState('');

    const [loading, setLoading] =
        useState(false);


    const handleSubmit =
    async (event) => {

        event.preventDefault();

        setError('');
        setLoading(true);

        try {

            const response =
                await fetch(
                    'http://192.168.0.208:3000/auth/login',
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type':
                            'application/json'
                        },

                        body:
                            JSON.stringify({
                                email,
                                password
                            })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                setError(
                    data.message ||
                    'No fue posible iniciar sesión'
                );

                return;
            }


            localStorage.setItem(
                'token',
                data.token
            );


            onLogin(
                data.token
            );


        } catch (error) {

            setError(
                'No fue posible establecer comunicación con el servidor'
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="login-container">

            <div className="login-card">

                <h1>
                    EcoHome Store
                </h1>

                <h2>
                    Chat Corporativo
                </h2>

                <p>
                    Ingrese con su cuenta
                    para acceder al chat interno.
                </p>


                <form
                    onSubmit={handleSubmit}
                >

                    <label>
                        Correo electrónico
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={
                            (event) =>
                            setEmail(
                                event.target.value
                            )
                        }
                        required
                    />


                    <label>
                        Contraseña
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={
                            (event) =>
                            setPassword(
                                event.target.value
                            )
                        }
                        required
                    />


                    {
                        error && (

                            <div className="error">

                                {error}

                            </div>

                        )
                    }


                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {
                            loading
                            ? 'Ingresando...'
                            : 'Ingresar'
                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;
