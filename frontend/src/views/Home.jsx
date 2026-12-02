
import { Link } from 'react-router-dom';

function Home({ user }) {

    return (
        <div>

            <section className="bg-blue-700 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20">

                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Gemeinsam mehr erleben.
                    </h1>

                    <p className="text-blue-100 text-lg max-w-2xl mb-8">
                        Willkommen beim EventBoard! Hier kannst du Veranstaltungen
                        entdecken, eigene Aktivitäten planen und gemeinsam mit
                        anderen Auszubildenden etwas unternehmen.
                    </p>

                    <Link
                        to={user ? '/events' : '/register'}
                        className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50"
                    >
                        Veranstaltungen entdecken
                    </Link>

                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">

                <h2 className="text-2xl font-bold mb-4">
                    Was ist das EventBoard?
                </h2>

                <p className="text-gray-600 max-w-3xl leading-relaxed">
                    Das EventBoard ist eine zentrale Plattform für alle
                    Auszubildenden. Egal ob Workshops, Ausflüge oder gemeinsame
                    Aktivitäten – hier können Veranstaltungen geplant,
                    veröffentlicht und entdeckt werden.
                </p>

                {!user && (
                    <div className="mt-8">
                        <Link
                            to="/register"
                            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                        >
                            Jetzt registrieren
                        </Link>
                    </div>
                )}

            </section>

        </div>
    );
}

export default Home;
