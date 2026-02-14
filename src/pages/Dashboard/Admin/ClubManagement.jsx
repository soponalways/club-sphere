import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ClubManagement = () => {
    const queryClient = useQueryClient();
    const axios = useAxiosSecure();

    /* =======================
       Fetch all clubs
    ======================= */
    const { data: clubs = [], isLoading } = useQuery({
        queryKey: ["allClubs"],
        queryFn: async () => {
            const res = await axios.get("/clubs");
            return res.data.data;
        },
    });

    /* =======================
       Approve club
    ======================= */
    const approveMutation = useMutation({
        mutationFn: (clubId) =>
            axios.patch(`/clubs/approve/${clubId}`),
        onSuccess: () => {
            queryClient.invalidateQueries(["allClubs"]);
        },
    });

    /* =======================
       Reject club
    ======================= */
    const rejectMutation = useMutation({
        mutationFn: (clubId) =>
            axios.patch(`/clubs/reject/${clubId}`),
        onSuccess: () => {
            queryClient.invalidateQueries(["allClubs"]);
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
        <div className="p-4 md:p-6">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold">
                    Manage All Clubs
                </h2>
                <p className="text-gray-600 mt-1">
                    Approve or reject clubs and monitor activity.
                </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Club Name</th>
                            <th>Manager Email</th>
                            <th>Status</th>
                            <th>Membership Fee</th>
                            <th>Members</th>
                            <th>Events</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clubs.map((club, index) => (
                            <tr key={club._id}>
                                <td>{index + 1}</td>

                                <td className="font-medium">{club.clubName}</td>

                                <td>{club.managerEmail}</td>

                                <td>
                                    <span
                                        className={`badge capitalize
                      ${club.status === "approved" && "badge-success"}
                      ${club.status === "pending" && "badge-warning"}
                      ${club.status === "rejected" && "badge-error"}
                    `}
                                    >
                                        {club.status}
                                    </span>
                                </td>

                                <td>৳ {club.membershipFee}</td>

                                <td>{club.membersCount || 0}</td>

                                <td>{club.eventsCount || 0}</td>

                                <td>
                                    {club.status === "pending" ? (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => approveMutation.mutate(club._id)}
                                                className="btn btn-xs btn-success"
                                                disabled={approveMutation.isLoading}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                onClick={() => rejectMutation.mutate(club._id)}
                                                className="btn btn-xs btn-error"
                                                disabled={rejectMutation.isLoading}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-gray-400 text-sm">
                                            No actions
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}

                        {clubs.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center py-6 text-gray-500">
                                    No clubs found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ClubManagement;
