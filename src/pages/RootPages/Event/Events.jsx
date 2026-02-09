import React from 'react';
import useAxios from '../../../hooks/useAxios';
import { useQuery } from '@tanstack/react-query';
import EventCard from './EventCard';

const Events = () => {
    const axios = useAxios();

    const { data: eventsResponse = [], isLoading } = useQuery({
        queryKey: ["clubEvents"],
        queryFn: async () => {
            const res = await axios.get(
                `/events/`
            );
            return res.data;
        },
        // enabled: !!events,
    });
    const events = eventsResponse.data || [];
    console.log({ events });
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Page Header */}
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold mb-2">Upcoming Events</h1>
                <p className="text-base-content/80 max-w-2xl mx-auto">
                    Explore upcoming events organized by this club.
                    Join events, meet new people, and be part of exciting experiences.
                </p>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="flex justify-center py-20">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {/* Events Grid */}
            {!isLoading && (
                <div
                    className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
                >
                    {events.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!isLoading && events.length === 0 && (
                <div className="text-center py-20 opacity-70">
                    No upcoming events available for this club.
                </div>
            )}
        </div>
    );
};

export default Events;