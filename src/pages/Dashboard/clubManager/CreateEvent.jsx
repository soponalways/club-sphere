import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const CreateEvent = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure(); 

    // ========= Fetch Manager's Approved Clubs =========
    const { data: clubs = [], isLoading } = useQuery({
        queryKey: ["approvedClubs", user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `/clubs/manager/${user?.email}`
            );
            return res.data.filter((club) => club.status === "approved");
        },
        enabled: !!user?.email,
    });

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm();

    const isPaid = watch("isPaid");

    // ========= Create Event Mutation =========
    const { mutate, isPending } = useMutation({
        mutationFn: async (newEvent) => {
            const res = await axios.post(
                `/events`,
                newEvent
            );
            return res.data;
        },
        onSuccess: () => {
            reset();
            Swal.fire({
                icon: "success",
                title: "Event Created Successfully!",
                timer: 1500,
                showConfirmButton: false,
            });
        },
        onError: () => {
            toast.error("Failed to create event. Try again.");
        },
    });

    const onSubmit = (data) => {
        const eventData = {
            ...data,
            isPaid: data.isPaid === "true",
            eventFee: data.isPaid === "true" ? Number(data.eventFee) : 0,
            maxAttendees: data?.maxAttendees
                ? Number(data.maxAttendees)
                : "Unlimited",
            createdAt: new Date().toISOString(),
            managerEmail: user?.email,
        };

        mutate(eventData);
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-6">
                <div>
                    <h2 className="text-2xl font-bold">Create New Event</h2>
                    <p className="text-sm opacity-80">
                        Create events for your approved clubs
                    </p>
                </div>
            </div>

            {/* Clubs Loading */}
            {isLoading && (
                <div className="text-center py-10">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {/* Form */}
            {!isLoading && (
                <div className="bg-base-200 rounded-xl p-6">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >
                        {/* Club Select */}
                        <div>
                            <label className="font-semibold">Select Club</label>
                            <select
                                className="select select-bordered w-full"
                                {...register("clubId", { required: "Club selection required" })}
                            >
                                <option value="">-- Select Club --</option>
                                {clubs.map((club) => (
                                    <option key={club._id} value={club._id}>
                                        {club.clubName}
                                    </option>
                                ))}
                            </select>
                            {errors.clubId && (
                                <p className="text-red-500 text-sm">{errors.clubId.message}</p>
                            )}
                        </div>

                        {/* Title */}
                        <div>
                            <label className="font-semibold">Event Title</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("title", { required: "Title is required" })}
                            />
                            {errors.title && (
                                <p className="text-red-500 text-sm">{errors.title.message}</p>
                            )}
                        </div>

                        {/* Event Date */}
                        <div>
                            <label className="font-semibold">Event Date</label>
                            <input
                                type="date"
                                className="input input-bordered w-full"
                                {...register("eventDate", { required: "Event date required" })}
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="font-semibold">Location</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("location", { required: "Location required" })}
                            />
                        </div>

                        {/* Paid / Free */}
                        <div>
                            <label className="font-semibold">Is Paid?</label>
                            <select
                                className="select select-bordered w-full"
                                {...register("isPaid", { required: true })}
                            >
                                <option value="false">Free</option>
                                <option value="true">Paid</option>
                            </select>
                        </div>

                        {/* Event Fee */}
                        {isPaid === "true" && (
                            <div>
                                <label className="font-semibold">Event Fee</label>
                                <input
                                    type="number"
                                    className="input input-bordered w-full"
                                    {...register("eventFee", {
                                        required: "Event fee required for paid events",
                                    })}
                                    min="1"
                                />
                                {errors.eventFee && (
                                    <p className="text-red-500 text-sm">
                                        {errors.eventFee.message}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Max Attendees */}
                        <div>
                            <label className="font-semibold">Max Attendees (Optional)</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                {...register("maxAttendees")}
                            />
                        </div>

                        {/* Description Full Width */}
                        <div className="md:col-span-2">
                            <label className="font-semibold">Description</label>
                            <textarea
                                className="textarea textarea-bordered w-full"
                                rows={4}
                                {...register("description", { required: true })}
                            ></textarea>
                        </div>

                        {/* Submit */}
                        <div className="md:col-span-2 text-right">
                            <button className="btn btn-primary" disabled={isPending}>
                                {isPending ? "Creating..." : "Create Event"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default CreateEvent;
