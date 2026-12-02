
import { Link, useNavigate } from 'react-router-dom';

function Header({ user, onLogout }) {

    const navigate = useNavigate();

    function logout() {
        onLogout();
        navigate('/');
    }

    return (
        <header className="bg-white border-b border-gray-200">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link to="/" className="text-2xl font-bold text-blue-700">
                    EventBoard
                </Link>

                <div className="flex items-center gap-6 text-sm font-medium">

                    <Link to="/" className="text-gray-600 hover:text-blue-700">
                        Startseite
                    </Link>

                    {user && (
                        <>
                            <Link to="/events" className="text-gray-600 hover:text-blue-700">
                                Veranstaltungen
                            </Link>

                            <Link to="/my-events" className="text-gray-600 hover:text-blue-700">
                                Meine Veranstaltungen
                            </Link>

                            <span className="text-gray-500">
                                {user.display_name}
                            </span>

                            <button
                                onClick={logout}
                                className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg"
                            >
                                Abmelden
                            </button>
                        </>
                    )}

                    {!user && (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-blue-700">
                                Anmelden
                            </Link>

                            <Link
                                to="/register"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                            >
                                Registrieren
                            </Link>
                        </>
                    )}

                </div>
            </nav>
        </header>
    );
}

export default Header;
