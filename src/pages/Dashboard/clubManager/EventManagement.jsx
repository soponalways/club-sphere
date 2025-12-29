import { Link, useRevalidator } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const EventManagement = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure(); 
    const revalidator = useRevalidator(); 

    const { data: events = [], isLoading } = useQuery({
        queryKey: ["myEvents", user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `clubs-manager/events/${user?.email}`
            );
            return res.data;
        },
    });

    const handleClick = async (eventId) => {
        Swal.fire({
            title: "Do you want to delete?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't delete`
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await axios.delete(`/events/${eventId}`);
                // console.log(res);
                if (res.data?.deletedCount) {
                    Swal.fire("Delete!", "", "success");
                    revalidator.revalidate(); 
                }
            } else if (result.isDenied) {
                Swal.fire("You Cancle this Request", "", "info");
            }
        });
    }


    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-6">
                <div>
                    <h2 className="text-2xl font-bold">My Events Management</h2>
                    <p className="text-sm opacity-80">
                        Manage your club events here. You can view, edit, and track events.
                    </p>
                </div>

                <Link to="/dashboard/manager/create-event">
                    <button className="btn btn-primary">
                        + Create New Event
                    </button>
                </Link>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="text-center py-10">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {/* Table */}
            {!isLoading && (
                <div className="overflow-x-auto bg-base-200 p-4 rounded-xl">
                    <table className="table">
                        <thead>
                            <tr className="text-sm">
                                <th>#</th>
                                <th>Club ID</th>
                                <th>Title</th>
                                <th>Event Date</th>
                                <th>Location</th>
                                <th>Paid?</th>
                                <th>Fee</th>
                                <th>Max Attendees</th>
                                <th>Created</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {events.length === 0 && (
                                <tr>
                                    <td colSpan="10" className="text-center py-6">
                                        No Events Found
                                    </td>
                                </tr>
                            )}

                            {events?.map((event, idx) => (
                                <tr key={event._id}>
                                    <td>{idx + 1}</td>
                                    <td className="font-medium">{event.clubId}</td>

                                    <td className="font-semibold">
                                        {event.title}
                                    </td>

                                    <td>
                                        {new Date(event.eventDate).toLocaleDateString()}
                                    </td>

                                    <td>{event.location}</td>

                                    <td>
                                        {event.isPaid ? (
                                            <span className="badge badge-secondary">Paid</span>
                                        ) : (
                                            <span className="badge badge-success">Free</span>
                                        )}
                                    </td>

                                    <td>
                                        {event.isPaid ? `$${event.eventFee}` : "--"}
                                    </td>

                                    <td>{event?.maxAttendees || "Unlimited"}</td>

                                    <td>
                                        {new Date(event.createdAt).toLocaleDateString()}
                                    </td>

                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/dashboard/manager/events/${event._id}`}>
                                                <button className="btn btn-sm btn-secondary">
                                                    View
                                                </button>
                                            </Link>
                                            <button onClick={() => handleClick(event._id)} className="btn btn-sm btn-warning">
                                                    Delete
                                                </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}
        </div>
    );
};

export default EventManagement;
