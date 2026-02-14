import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../../../api/stripePromise";
import toast from "react-hot-toast";
import CheckoutForm from "./CheckoutForm";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const JoinClub = () => {
    const { clubId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const axios = useAxiosSecure();

    // Fetch club details
    const { data: club, isLoading } = useQuery({
        queryKey: ["club", clubId],
        queryFn: async () => {
            const res = await axios.get(
                `/club/${clubId}`
            );
            return res.data;
        },
    });

    //    Free join mutation
    const joinMutation = useMutation({
        mutationFn: async () => {
            return axios.post("/memberships", {
                clubId,
                clubName: club.clubName,
                memberEmail: user.email,
                managerEmail: club.managerEmail,
                fee: 0,
            });
        },
        onSuccess: () => {
            toast.success("Successfully joined the club!");
            navigate(`/dashboard/${user.role === "admin" ? "admin" : user.role === "clubManager" ? "manager" : "member"}`);
        },
        onError: () => {
            toast.error("Failed to join club");
        },
    });

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg" />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-4 md:p-6">
            {/* Club Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-base-100 p-6 rounded-lg shadow">
                <img
                    src={club.bannerImage}
                    alt={club.clubName}
                    className="w-full h-64 object-cover rounded-lg"
                />

                <div className="space-y-3">
                    <h1 className="text-2xl md:text-3xl font-bold">
                        {club.clubName}
                    </h1>

                    <p className="text-gray-600">{club.description}</p>

                    <div className="text-sm space-y-1">
                        <p><strong>Category:</strong> {club.category}</p>
                        <p><strong>Location:</strong> {club.location}</p>
                        <p>
                            <strong>Membership Fee:</strong>{" "}
                            {club.membershipFee === 0
                                ? "Free"
                                : `৳ ${club.membershipFee}`}
                        </p>
                    </div>
                </div>
            </div>

            {/* Join Section */}
            <div className="mt-8 bg-base-200 p-6 rounded-lg">
                {club.membershipFee === 0 ? (
                    <>
                        <h2 className="text-xl font-semibold mb-4">
                            Join this club for free
                        </h2>

                        <button
                            onClick={() => joinMutation.mutate()}
                            className="btn btn-success"
                            disabled={joinMutation.isLoading}
                        >
                            Join Club
                        </button>
                    </>
                ) : (
                    <>
                        <h2 className="text-xl font-semibold mb-4">
                            Complete payment to join
                        </h2>

                        <Elements stripe={stripePromise}>
                            <CheckoutForm club={club} />
                        </Elements>
                    </>
                )}
            </div>
        </div>
    );
};

export default JoinClub;
