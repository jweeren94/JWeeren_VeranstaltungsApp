
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';

function Login({ onLogin }) {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            const data = await login({ email, password });

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            onLogin(data.user);
            navigate('/events');

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="max-w-md mx-auto py-16 px-6">

            <h1 className="text-3xl font-bold mb-2">Anmelden</h1>
            <p className="text-gray-500 mb-8">Melde dich bei deinem EventBoard-Konto an.</p>

            <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-6 space-y-5">

                <div>
                    <label className="block mb-1 font-medium">E-Mail-Adresse</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        className="w-full border rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Passwort</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        className="w-full border rounded-lg p-3"
                    />
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                    Anmelden
                </button>

            </form>

            <p className="text-center text-gray-600 mt-6">
                Noch kein Konto? <Link to="/register" className="text-blue-600">Registrieren</Link>
            </p>

        </div>
    );
}

export default Login;
