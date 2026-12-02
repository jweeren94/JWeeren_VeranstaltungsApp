
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        display_name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            const data = await register(form);
            setSuccess(data.message);

            setTimeout(() => navigate('/login'), 1200);

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="max-w-md mx-auto py-16 px-6">

            <h1 className="text-3xl font-bold mb-2">Registrieren</h1>
            <p className="text-gray-500 mb-8">Erstelle dein EventBoard-Konto.</p>

            <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-6 space-y-5">

                <div>
                    <label className="block mb-1 font-medium">Anzeigename</label>
                    <input
                        name="display_name"
                        value={form.display_name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">E-Mail-Adresse</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Passwort</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        minLength="8"
                        className="w-full border rounded-lg p-3"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                        Mindestens 8 Zeichen, ein Großbuchstabe, eine Zahl und ein Sonderzeichen.
                    </p>
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}
                {success && <p className="text-green-600 text-sm">{success}</p>}

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                    Konto erstellen
                </button>

            </form>

            <p className="text-center text-gray-600 mt-6">
                Bereits registriert? <Link to="/login" className="text-blue-600">Anmelden</Link>
            </p>

        </div>
    );
}

export default Register;
