import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/share/Loading";

const MyClubs = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure();

    const { data: clubsResult = [], isLoading } = useQuery({
        queryKey: ["membersClub", user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `/clubs/member/${user?.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });
    const clubs = clubsResult?.data;
    // console.log({ clubs });

    if (isLoading) return <Loading />

    return (
        <div className="p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold">My Clubs</h2>
                    <p className="text-sm opacity-70">
                        My Joined clubs — view details and explore activities.
                    </p>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto shadow rounded-lg">
                <table className="table table-zebra w-full">
                    <thead className="bg-base-200">
                        <tr>
                            <th>#</th>
                            <th>Club Name</th>
                            <th>Membership Fee</th>
                            <th>Status</th>
                            <th>Joined Date </th>
                            <th>Expires Date </th>
                        </tr>
                    </thead>

                    <tbody>
                        {clubs?.length ? (
                            clubs?.map((club, i) => (
                                <tr key={club._id}>
                                    <td>{i + 1}</td>
                                    <td className="font-semibold">{club.clubName}</td>

                                    <td>
                                        {club.fee === 0 ? (
                                            <span className="badge badge-success">Free</span>
                                        ) : (
                                            `$${club.fee}`
                                        )}
                                    </td>

                                    <td>
                                        <span
                                            className={`badge ${club.status === "approved"
                                                ? "badge-success"
                                                : club.status === "pending"
                                                    ? "badge-warning"
                                                    : "badge-error"
                                                }`}
                                        >
                                            {club.status}
                                        </span>
                                    </td>
                                    <td>{club.joinedAt.split("T")[0]}</td>
                                    <td>{club.expiresIn.split("T")[0]}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="text-center py-6">
                                    No clubs found!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyClubs;
