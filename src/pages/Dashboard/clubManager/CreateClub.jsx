import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const CreateClub = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure(); 
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    // === Create Club Mutation ===
    const { mutate, isPending } = useMutation({
        mutationFn: async (clubData) => {
            const res = await axios.post(
                `/clubs-manager/clubs`,
                clubData
            );
            return res.data;
        },
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Club Created Successfully!",
                timer: 1500,
                showConfirmButton: false,
            });
            reset();
        },
        onError: () => {
            toast.error("Failed to create club. Try again!");
        },
    });

    const onSubmit = (data) => {
        const clubData = {
            ...data,
            status: "pending", 
            membershipFee: Number(data.membershipFee),
            managerEmail: user?.email,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        mutate(clubData);
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 mb-6">
                <div>
                    <h2 className="text-2xl font-bold">Create New Club</h2>
                    <p className="text-sm opacity-80">
                        Fill the form below to create a new club
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="bg-base-200 rounded-xl p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Club Name */}
                    <div>
                        <label className="font-semibold">Club Name</label>
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            {...register("clubName", { required: "Club name is required" })}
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
                            {...register("category", { required: "Category is required" })}
                        >
                            <option value="">Select Category</option>
                            <option>Photography</option>
                            <option>Sports</option>
                            <option>Tech</option>
                            <option>Music</option>
                            <option>Travel</option>
                        </select>
                        {errors.category && (
                            <p className="text-red-500 text-sm">{errors.category.message}</p>
                        )}
                    </div>

                    {/* Location */}
                    <div>
                        <label className="font-semibold">Location</label>
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            {...register("location", { required: "Location is required" })}
                        />
                        {errors.location && (
                            <p className="text-red-500 text-sm">{errors.location.message}</p>
                        )}
                    </div>

                    {/* Banner Image */}
                    <div>
                        <label className="font-semibold">Banner Image URL</label>
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            {...register("bannerImage", {
                                required: "Banner image is required",
                            })}
                        />
                        {errors.bannerImage && (
                            <p className="text-red-500 text-sm">{errors.bannerImage.message}</p>
                        )}
                    </div>

                    {/* Membership Fee */}
                    <div>
                        <label className="font-semibold">Membership Fee</label>
                        <input
                            type="number"
                            className="input input-bordered w-full"
                            {...register("membershipFee", { required: true })}
                            placeholder="0 for free"
                            min="0"
                        />
                    </div>


                    {/* Description Full Width */}
                    <div className="md:col-span-2">
                        <label className="font-semibold">Description</label>
                        <textarea
                            className="textarea textarea-bordered w-full"
                            rows={4}
                            {...register("description", {
                                required: "Description is required",
                            })}
                        ></textarea>
                        {errors.description && (
                            <p className="text-red-500 text-sm">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Manager Email (Read Only) */}
                    <div className="md:col-span-2">
                        <label className="font-semibold">Manager Email</label>
                        <input
                            type="email"
                            readOnly
                            defaultValue={user?.email}
                            className="input input-bordered w-full"
                            {...register("managerEmail")}
                        />
                    </div>

                    {/* Submit */}
                    <div className="md:col-span-2 text-right">
                        <button disabled={isPending} className="btn btn-primary">
                            {isPending ? "Creating..." : "Create Club"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateClub;
