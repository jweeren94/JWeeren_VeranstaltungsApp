
import { useState } from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Header from './components/Header';

import Home from './views/Home';
import Login from './views/Login';
import Register from './views/Register';
import Events from './views/Events';
import EventDetail from './views/EventDetail';
import MyEvents from './views/MyEvents';

function App() {

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch {
            return null;
        }
    });

    function handleLogin(userData) {
        setUser(userData);
    }

    function handleLogout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    }

    // Schutz für angemeldete Benutzer
    function ProtectedRoute({ children }) {
        return user ? children : <Navigate to="/login" replace />;
    }

    return (
        <BrowserRouter>

            <div className="min-h-screen flex flex-col bg-gray-50">

                <Header user={user} onLogout={handleLogout} />

                <div className="flex-1">

                    <Routes>

                        <Route
                            path="/"
                            element={<Home user={user} />}
                        />

                        <Route
                            path="/login"
                            element={
                                user
                                    ? <Navigate to="/events" />
                                    : <Login onLogin={handleLogin} />
                            }
                        />

                        <Route
                            path="/register"
                            element={
                                user
                                    ? <Navigate to="/events" />
                                    : <Register />
                            }
                        />

                        <Route
                            path="/events"
                            element={
                                <ProtectedRoute>
                                    <Events />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/events/:id"
                            element={
                                <ProtectedRoute>
                                    <EventDetail />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/my-events"
                            element={
                                <ProtectedRoute>
                                    <MyEvents />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="*"
                            element={<Navigate to="/" />}
                        />

                    </Routes>

                </div>

                <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
                    EventBoard – Veranstaltungsplattform für Auszubildende
                </footer>

            </div>

        </BrowserRouter>
    );
}

export default App;
