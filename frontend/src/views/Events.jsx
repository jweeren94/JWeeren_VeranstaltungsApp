
import { useEffect, useState } from 'react';
import { getEvents } from '../services/api';
import EventCard from '../components/EventCard';

function Events() {

    const [events, setEvents] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getEvents()
            .then(setEvents)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="max-w-7xl mx-auto px-6 py-12">

            <h1 className="text-3xl font-bold mb-3">Veranstaltungen</h1>

            <p className="text-gray-500 mb-8">
                Entdecke die neuesten Veranstaltungen unserer Auszubildenden.
            </p>

            {loading && <p>Veranstaltungen werden geladen...</p>}

            {error && <p className="text-red-600">{error}</p>}

            {!loading && !error && events.length === 0 && (
                <p className="text-gray-500">Aktuell gibt es noch keine Veranstaltungen.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>

        </main>
    );
}

export default Events;
