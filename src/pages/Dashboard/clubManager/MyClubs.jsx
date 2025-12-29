import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../Components/share/Loading";

const MyClubs = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure(); 

    const { data: clubsResult = [], isLoading } = useQuery({
        queryKey: ["myClubs", user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `/clubs-manager/clubs/${user?.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });
    const clubs = clubsResult?.data; 
  console.log(clubs);

    if (isLoading) return <Loading />

    return (
        <div className="p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold">My Clubs</h2>
                    <p className="text-sm opacity-70">
                        Manage your created clubs — view, edit or update them.
                    </p>
                </div>

                <Link to="/dashboard/manager/create-club">
                    <button className="btn btn-primary hover:btn-secondary btn-sm md:btn-md lg:btn-lg">Create New Club</button>
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto shadow rounded-lg">
                <table className="table table-zebra w-full">
                    <thead className="bg-base-200">
                        <tr>
                            <th>#</th>
                            <th>Banner</th>
                            <th>Club Name</th>
                            <th>Category</th>
                            <th>Location</th>
                            <th>Membership Fee</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clubs?.length ? (
                            clubs?.map((club, i) => (
                                <tr key={club._id}>
                                    <td>{i + 1}</td>

                                    <td>
                                        <div className="avatar">
                                            <div className="mask mask-squircle w-12 h-12">
                                                <img src={club.bannerImage} alt="banner" />
                                            </div>
                                        </div>
                                    </td>

                                    <td className="font-semibold">{club.clubName}</td>
                                    <td>{club.category}</td>
                                    <td>{club.location}</td>

                                    <td>
                                        {club.membershipFee === 0 ? (
                                            <span className="badge badge-success">Free</span>
                                        ) : (
                                            `$${club.membershipFee}`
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

                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/dashboard/manager/clubs/${club._id}`}>
                                                <button className="btn btn-xs btn-info">View</button>
                                            </Link>

                                            <Link to={`/dashboard/manager/edit-club/${club._id}`}>
                                                <button className="btn btn-xs btn-warning">
                                                    Edit
                                                </button>
                                            </Link>
                                        </div>
                                    </td>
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
