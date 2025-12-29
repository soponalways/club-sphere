import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const EditClub = () => {
    const { id } = useParams(); // clubId from route
    const axios = useAxiosSecure(); 

    // ===== Fetch Club Data =====
    const { data: club = {}, isLoading } = useQuery({
        queryKey: ["club", id],
        queryFn: async () => {
            const res = await axios.get(`/club/${id}`);
            return res.data;
        },
    });

    const {
        register,
        handleSubmit,
        reset, 
        formState: { errors },
    } = useForm();


    // ===== Update Mutation =====
    const { mutate, isPending } = useMutation({
        mutationFn: async (updatedClub) => {
            const res = await axios.put(
                `/clubs-manager/clubs/${id}`,
                updatedClub
            );
            return res.data;
        },
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Club Updated Successfully!",
                timer: 1500,
                showConfirmButton: false,
            });
            reset(); 
        },
        onError: () => {
            toast.error("Failed to update club. Try again.");
        },
    });

    const onSubmit = (data) => {
        const updatedClub = {
            ...data,
            membershipFee: Number(data.membershipFee),
            updatedAt: new Date().toISOString(),
        };

        mutate(updatedClub);
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-6">
                <div>
                    <h2 className="text-2xl font-bold">Edit Club</h2>
                    <p className="text-sm opacity-80">
                        Update your club information below
                    </p>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="text-center">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {!isLoading && (
                <div className="bg-base-200 rounded-xl p-6">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >
                        {/* Club Name */}
                        <div>
                            <label className="font-semibold">Club Name</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("clubName", { required: "Club Name is required" , value: club?.clubName})}
                            />
                            {errors.clubName && (
                                <p className="text-red-500 text-sm">{errors.clubName.message}</p>
                            )}
                        </div>

                        {/* Category */}
                        <div>
                            <label className="font-semibold">Category</label>
                            <select
                                className="select select-bordered w-full"
                                {...register("category", { required: "Category required" , value: club?.category})}
                            >
                                <option>Photography</option>
                                <option>Sports</option>
                                <option>Tech</option>
                                <option>Music</option>
                                <option>Travel</option>
                            </select>
                        </div>

                        {/* Location */}
                        <div>
                            <label className="font-semibold">Location</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("location", { required: "Location required", value: club?.location })}
                            />
                        </div>

                        {/* Banner Image */}
                        <div>
                            <label className="font-semibold">Banner Image URL</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                {...register("bannerImage", { required: true, value: club?.bannerImage })}
                            />
                        </div>

                        {/* Membership Fee */}
                        <div>
                            <label className="font-semibold">Membership Fee</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                {...register("membershipFee", { required: true, value: club?.membershipFee })}
                                min="0"
                            />
                        </div>

                        {/* Description Full Width */}
                        <div className="md:col-span-2">
                            <label className="font-semibold">Description</label>
                            <textarea
                                className="textarea textarea-bordered w-full"
                                rows={4}
                                {...register("description", { required: true, value: club?.description })}
                            ></textarea>
                        </div>

                        {/* Submit */}
                        <div className="md:col-span-2 text-right">
                            <button className="btn btn-primary" disabled={isPending}>
                                {isPending ? "Updating..." : "Update Club"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default EditClub;
