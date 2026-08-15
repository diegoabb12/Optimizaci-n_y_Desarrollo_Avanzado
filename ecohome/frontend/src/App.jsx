import {
    useState
} from 'react';

import Login
from './components/Login';

import Chat
from './components/Chat';

import './App.css';


function App() {

    const [token, setToken] =
        useState(
            localStorage.getItem(
                'token'
            )
        );


    const handleLogin =
    (newToken) => {

        setToken(
            newToken
        );

    };


    const handleLogout =
    () => {

        localStorage.removeItem(
            'token'
        );

        setToken(
            null
        );

    };


    if (!token) {

        return (
            <Login
                onLogin={handleLogin}
            />
        );

    }


    return (

        <Chat
            token={token}
            onLogout={handleLogout}
        />

    );

}


export default App;
