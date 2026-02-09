import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";

const EventDetails = () => {
    const { id } = useParams();
    const axios = useAxios();

    const { data: eventResponse, isLoading } = useQuery({
        queryKey: ["eventDetails", id],
        queryFn: async () => {
            const res = await axios.get(
                `/events/${id}`
            );
            return res.data;
        },
        enabled: !!id,
    });
    const event = eventResponse?.data;
    // console.log({ event });

    if (isLoading) {
        return (
            <div className="flex justify-center py-32">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="text-center py-32">
                <p className="text-error">Event not found</p>
            </div>
        );
    }

    const {
        title,
        description,
        eventDate,
        location,
        isPaid,
        eventFee,
        maxAttendees,
        createdAt,
        clubName,
        clubId,
    } = event;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Page Header */}
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold mb-2">{title}</h1>
                <p className="text-base-content/80 max-w-2xl mx-auto">
                    Explore event details, location, schedule, and registration information.
                </p>
            </div>

            {/* Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Content */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="bg-base-100 rounded-xl shadow p-6 space-y-4">
                        <h2 className="text-xl font-semibold">About This Event</h2>
                        <p className="text-base-content/80 leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div className="bg-base-100 rounded-xl shadow p-6">
                        <h2 className="text-xl font-semibold mb-3">Event Information</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <p>
                                <span className="font-medium">📅 Date:</span>{" "}
                                {new Date(eventDate).toLocaleDateString()}
                            </p>
                            <p>
                                <span className="font-medium">📍 Location:</span> {location}
                            </p>
                            <p>
                                <span className="font-medium">🎟 Type:</span>{" "}
                                {isPaid ? "Paid Event" : "Free Event"}
                            </p>
                            {isPaid && (
                                <p>
                                    <span className="font-medium">💰 Fee:</span> ${eventFee}
                                </p>
                            )}
                            {maxAttendees && (
                                <p>
                                    <span className="font-medium">👥 Max Attendees:</span>{" "}
                                    {maxAttendees}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="bg-base-200 rounded-xl p-6 space-y-4 h-fit">
                    <h3 className="font-semibold text-lg">Event Summary</h3>

                    <div className="text-sm space-y-2">
                        <p>
                            <span className="font-medium">Club:</span>{" "}
                            <Link
                                to={`/clubs/${clubId}`}
                                className="link link-primary"
                            >
                                {clubName || "View Club"}
                            </Link>
                        </p>

                        <p>
                            <span className="font-medium">Created:</span>{" "}
                            {new Date(createdAt).toLocaleDateString()}
                        </p>

                        <p>
                            <span className="font-medium">Status:</span>{" "}
                            {isPaid ? (
                                <span className="badge badge-secondary">Paid</span>
                            ) : (
                                <span className="badge badge-success">Free</span>
                            )}
                        </p>
                    </div>

                    <div className="pt-3">
                        <Link
                            to={`/events/register/${id}`}
                            className="btn btn-primary w-full"
                        >
                            Register for Event
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
