
import { Link } from 'react-router-dom';

function EventCard({ event }) {

    return (
        <article className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">

            <img
                src={event.image || 'https://placehold.co/600x350?text=Event'}
                alt={event.title}
                className="w-full h-48 object-cover"
            />

            <div className="p-5">

                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {event.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4">
                    {event.short_description}
                </p>

                <div className="flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                        Von {event.creator || event.display_name}
                    </span>

                    <Link
                        to={`/events/${event.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    >
                        Details →
                    </Link>

                </div>

            </div>

        </article>
    );
}

export default EventCard;
