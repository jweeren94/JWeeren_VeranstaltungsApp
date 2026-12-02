
import { useEffect, useState } from 'react';
import {
    getMyEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    publishEvent
} from '../services/api';

import EventForm from '../components/EventForm';

function MyEvents() {

    const [events, setEvents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');

    async function loadEvents() {
        try {
            const data = await getMyEvents();
            setEvents(data);
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        loadEvents();
    }, []);

    async function handleSave(data) {
        try {
            if (editing) {
                await updateEvent(editing.id, data);
            } else {
                await createEvent(data);
            }

            setShowForm(false);
            setEditing(null);
            setError('');
            await loadEvents();

        } catch (error) {
            setError(error.message);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm('Möchtest du diese Veranstaltung wirklich löschen?')) {
            return;
        }

        try {
            await deleteEvent(id);
            await loadEvents();
        } catch (error) {
            setError(error.message);
        }
    }

    async function handlePublish(event) {
        try {
            await publishEvent(event.id, !event.published);
            await loadEvents();
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <main className="max-w-7xl mx-auto px-6 py-12">

            <div className="flex justify-between items-center mb-8">

                <div>
                    <h1 className="text-3xl font-bold">Meine Veranstaltungen</h1>
                    <p className="text-gray-500 mt-2">
                        Verwalte deine erstellten Veranstaltungen.
                    </p>
                </div>

                {!showForm && (
                    <button
                        onClick={() => {
                            setEditing(null);
                            setShowForm(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
                    >
                        + Neue Veranstaltung
                    </button>
                )}

            </div>

            {error && (
                <p className="text-red-600 mb-5">{error}</p>
            )}

            {showForm && (
                <div className="mb-10">
                    <EventForm
                        key={editing?.id || 'new'}
                        initialData={editing}
                        onSubmit={handleSave}
                        onCancel={() => {
                            setShowForm(false);
                            setEditing(null);
                        }}
                    />
                </div>
            )}

            {events.length === 0 && !showForm && (
                <p className="text-gray-500">
                    Du hast noch keine Veranstaltungen erstellt.
                </p>
            )}

            <div className="space-y-4">

                {events.map(event => (

                    <div
                        key={event.id}
                        className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center gap-5"
                    >

                        <img
                            src={event.image || 'https://placehold.co/200x130?text=Event'}
                            alt={event.title}
                            className="w-full md:w-40 h-28 object-cover rounded-lg"
                        />

                        <div className="flex-1">

                            <h2 className="text-lg font-semibold">
                                {event.title}
                            </h2>

                            <p className="text-gray-500 text-sm mt-1">
                                {event.short_description}
                            </p>

                            <span className={`inline-block mt-3 text-xs px-3 py-1 rounded-full ${
                                event.published
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-600'
                            }`}>
                                {event.published ? 'Veröffentlicht' : 'Entwurf'}
                            </span>

                        </div>

                        <div className="flex flex-wrap gap-2">

                            <button
                                onClick={() => handlePublish(event)}
                                className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm"
                            >
                                {event.published ? 'Zurückziehen' : 'Veröffentlichen'}
                            </button>

                            <button
                                onClick={() => {
                                    setEditing(event);
                                    setShowForm(true);
                                }}
                                className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm"
                            >
                                Bearbeiten
                            </button>

                            <button
                                onClick={() => handleDelete(event.id)}
                                className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm"
                            >
                                Löschen
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default MyEvents;
