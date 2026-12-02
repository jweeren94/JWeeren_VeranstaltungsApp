
const API_URL = '/api';

// Allgemeine API-Funktion
async function request(endpoint, options = {}) {

    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Ein Fehler ist aufgetreten!');
    }

    return data;
}


// Benutzer
export const register = (userData) =>
    request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
    });

export const login = (userData) =>
    request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(userData)
    });


// Veranstaltungen
export const getEvents = () =>
    request('/events');

export const getMyEvents = () =>
    request('/events/my');

export const getEvent = (id) =>
    request(`/events/${id}`);

export const createEvent = (eventData) =>
    request('/events', {
        method: 'POST',
        body: JSON.stringify(eventData)
    });

export const updateEvent = (id, eventData) =>
    request(`/events/${id}`, {
        method: 'PUT',
        body: JSON.stringify(eventData)
    });

export const deleteEvent = (id) =>
    request(`/events/${id}`, {
        method: 'DELETE'
    });

export const publishEvent = (id, published) =>
    request(`/events/${id}/publish`, {
        method: 'PATCH',
        body: JSON.stringify({ published })
    });
