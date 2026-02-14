import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import { useState } from "react";
import { SearchIcon } from "lucide-react";

const ManageUsers = () => {
    const queryClient = useQueryClient();
    const axios = useAxiosSecure();
    const { user: currentLogedinUser } = useAuth();
    const [search, setSearch] = useState("");

    // Fetch users
    const { data: users = [], isLoading } = useQuery({
        queryKey: ["users", search],
        queryFn: async () => {
            const res = await axios.get(
                `/users?search=${search}`
            );
            return res.data.data;
        },
    });

    // Update role
    const roleMutation = useMutation({
        mutationFn: async ({ userId, role }) => {
            return axios.patch(
                `/users/${userId}/role`,
                { role }
            );
        },
        onSuccess: () => {
            toast.success("User role updated");
            queryClient.invalidateQueries(["users"]);
        },
        onError: () => {
            toast.error("Failed to update role");
        },
    });

    // Toggle block
    const blockMutation = useMutation({
        mutationFn: async ({ userId, isBlocked }) => {
            return axios.patch(
                `/users/${userId}/block`,
                { isBlocked }
            );
        },
        onSuccess: () => {
            toast.success("User status updated");
            queryClient.invalidateQueries(["users"]);
        },
        onError: () => {
            toast.error("Failed to update status");
        },
    });

    if (isLoading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    const onSearchSubmit = e => {
        e.preventDefault();
        // Trigger a refetch of the users query with the new search value
        queryClient.invalidateQueries(["users", search]);

        const form = e.target;
        const searchValue = form.searchInput.value.trim();
        setSearch(searchValue);
    }

    return (
        <div className="p-4 md:p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Manage Users</h1>
                <p className="text-sm text-base-content/70">
                    Control user roles and account status across the platform.
                </p>

                <div className="mt-4 md:mt-5">
                    <form onSubmit={onSearchSubmit}>
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="input input-bordered w-full max-w-xs"
                            name="searchInput"
                        // value={search}
                        // onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="submit" className="btn btn-sm md:btn-md btn-primary ml-2">
                            <SearchIcon className="" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto bg-base-100 rounded-xl shadow">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>

                                <td className="font-medium">
                                    {user.displayName || "N/A"}
                                </td>

                                <td>{user.email}</td>

                                <td>
                                    <span
                                        className={`badge ${user.role === "admin"
                                            ? "badge-error"
                                            : user.role === "clubManager"
                                                ? "badge-secondary"
                                                : "badge-primary"
                                            }`}
                                    >
                                        {user.role}
                                    </span>
                                </td>

                                <td>
                                    <span
                                        className={`badge ${user?.isBlocked
                                            ? "badge-error"
                                            : "badge-success"
                                            }`}
                                    >
                                        {user?.isBlocked ? "Blocked" : "Active"}
                                    </span>
                                </td>

                                <td className="flex gap-2 justify-center">
                                    {/* Role Change */}
                                    <select
                                        className="select select-sm select-bordered"
                                        value={user.role}
                                        onChange={(e) =>
                                            roleMutation.mutate({
                                                userId: user._id,
                                                role: e.target.value,
                                            })
                                        }
                                        disabled={user.email === currentLogedinUser.email}
                                    >
                                        <option value="member">Member</option>
                                        <option value="clubManager">Club Manager</option>
                                        <option value="admin">Admin</option>
                                    </select>

                                    {/* Block Toggle */}
                                    <button
                                        onClick={() =>
                                            blockMutation.mutate({
                                                userId: user._id,
                                                isBlocked: !user.isBlocked,
                                            })
                                        }
                                        className={`btn btn-sm ${user.isBlocked
                                            ? "btn-success"
                                            : "btn-error"
                                            }`}
                                        disabled={user.email === currentLogedinUser.email}
                                    >
                                        {user.isBlocked ? "Unblock" : "Block"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;
