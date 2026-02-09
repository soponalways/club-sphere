import { FaCalendar, FaMapLocation } from "react-icons/fa6";
import { Link } from "react-router";

const EventCard = ({ event }) => {
    const {
        _id,
        title,
        eventDate,
        location,
        isPaid,
        eventFee,
    } = event;

    return (
        <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all h-full border border-base-300">
            <div className="card-body flex flex-col">
                <h2 className="card-title">{title}</h2>

                <p className="text-sm opacity-80">
                    <FaMapLocation /> {location}
                </p>

                <p className="text-sm">
                    <FaCalendar /> {new Date(eventDate).toLocaleDateString()}
                </p>

                <div className="mt-2">
                    {isPaid ? (
                        <span className="badge badge-secondary">
                            ${eventFee} Paid Event
                        </span>
                    ) : (
                        <span className="badge badge-success">Free Event</span>
                    )}
                </div>

                <div className="mt-auto flex gap-2 pt-4">
                    <Link
                        to={`/events/${_id}`}
                        className="btn btn-outline btn-sm w-1/2"
                    >
                        View
                    </Link>

                    <Link
                        to={`/events/register/${_id}`}
                        className="btn btn-primary btn-sm w-1/2"
                    >
                        Register
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
