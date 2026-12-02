
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEvent } from '../services/api';

function EventDetail() {

    const { id } = useParams();

    const [event, setEvent] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        getEvent(id)
            .then(setEvent)
            .catch(error => setError(error.message));
    }, [id]);

    if (error) {
        return <p className="max-w-5xl mx-auto py-12 text-red-600">{error}</p>;
    }

    if (!event) {
        return <p className="max-w-5xl mx-auto py-12">Wird geladen...</p>;
    }

    return (
        <main className="max-w-5xl mx-auto px-6 py-12">

            <Link to="/events" className="text-blue-600 hover:underline">
                ← Zurück zu den Veranstaltungen
            </Link>

            <img
                src={event.image || 'https://placehold.co/1200x500?text=Event'}
                alt={event.title}
                className="w-full h-80 object-cover rounded-xl mt-6 mb-8"
            />

            <h1 className="text-4xl font-bold mb-4">
                {event.title}
            </h1>

            <p className="text-gray-500 mb-6">
                Erstellt von {event.creator}
            </p>

            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {event.description}
            </div>

        </main>
    );
}

export default EventDetail;
