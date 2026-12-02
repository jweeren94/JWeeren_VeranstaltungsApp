
import { useState } from 'react';

function EventForm({ onSubmit, initialData, onCancel }) {

    const [form, setForm] = useState({
        title: initialData?.title || '',
        short_description: initialData?.short_description || '',
        description: initialData?.description || '',
        image: initialData?.image || ''
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">

            <h2 className="text-xl font-semibold">
                {initialData ? 'Veranstaltung bearbeiten' : 'Neue Veranstaltung'}
            </h2>

            <div>
                <label className="block text-sm font-medium mb-1">Titel</label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    maxLength="150"
                    className="w-full border rounded-lg p-3"
                    placeholder="Titel der Veranstaltung"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Kurzbeschreibung</label>
                <input
                    name="short_description"
                    value={form.short_description}
                    onChange={handleChange}
                    required
                    maxLength="255"
                    className="w-full border rounded-lg p-3"
                    placeholder="Kurze Zusammenfassung"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Beschreibung</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full border rounded-lg p-3"
                    placeholder="Beschreibe deine Veranstaltung..."
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Bild-URL</label>
                <input
                    name="image"
                    type="url"
                    value={form.image}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                    placeholder="https://..."
                />
            </div>

            <div className="flex gap-3">

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
                >
                    Speichern
                </button>

                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-100 hover:bg-gray-200 px-5 py-3 rounded-lg"
                    >
                        Abbrechen
                    </button>
                )}

            </div>

        </form>
    );
}

export default EventForm;
