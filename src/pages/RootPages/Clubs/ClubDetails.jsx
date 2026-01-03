import { useParams, Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";

const ClubDetails = () => {
    const { id } = useParams();
    const axios = useAxios(); 

    const { data: club, isLoading } = useQuery({
        queryKey: ["clubDetails", id],
        queryFn: async () => {
            const res = await axios.get(
                `/clubs/${id}`
            );
            return res.data.data;
        },
        enabled: !!id,
    });

    if (isLoading) {
        return (
            <div className="flex justify-center py-32">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!club) {
        return (
            <div className="text-center py-32">
                <p className="text-error">Club not found</p>
            </div>
        );
    }

    const {
        clubName,
        description,
        category,
        location,
        bannerImage,
        membershipFee,
        status,
        managerEmail,
        createdAt,
    } = club;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Banner */}
            <div className="rounded-xl overflow-hidden mb-8 h-55 md:h-55">
                <img
                    src={bannerImage}
                    alt={clubName}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Content */}
                <div className="lg:col-span-2 space-y-5">
                    <h1 className="text-3xl font-bold">{clubName}</h1>

                    <p className="text-base-content/80 leading-relaxed">
                        {description}
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <span className="badge badge-outline">{category}</span>
                        <span className="badge badge-outline">{location}</span>

                        {membershipFee === 0 ? (
                            <span className="badge badge-success">Free Membership</span>
                        ) : (
                            <span className="badge badge-secondary">
                                ${membershipFee} Membership Fee
                            </span>
                        )}
                    </div>

                    <div className="pt-4">
                        <Link
                            to={`/clubs/join/${club._id}`}
                            className="btn btn-primary"
                        >
                            Join Club
                        </Link>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="bg-base-200 rounded-xl p-5 space-y-4">
                    <h3 className="font-semibold text-lg">Club Information</h3>

                    <div className="text-sm space-y-2">
                        <p>
                            <span className="font-medium">Status:</span>{" "}
                            <span
                                className={`badge ${status === "approved"
                                        ? "badge-success"
                                        : status === "pending"
                                            ? "badge-warning"
                                            : "badge-error"
                                    }`}
                            >
                                {status}
                            </span>
                        </p>

                        <p>
                            <span className="font-medium">Location:</span> {location}
                        </p>

                        <p>
                            <span className="font-medium">Category:</span> {category}
                        </p>

                        <p>
                            <span className="font-medium">Manager:</span> {managerEmail}
                        </p>

                        <p>
                            <span className="font-medium">Created:</span>{" "}
                            {new Date(createdAt).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClubDetails;
