import { useQuery } from "@tanstack/react-query";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AdminOverview = () => {
    const axios = useAxiosSecure();
    const { data, isLoading } = useQuery({
        queryKey: ["adminOverview"],
        queryFn: async () => {
            const res = await axios.get("/admin/overview");
            return res.data;
        },
    });
    console.log({ data });

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg" />
            </div>
        );
    }

    const { summary, charts } = data;

    return (
        <div className="p-4 md:p-6 space-y-8">
            {/* =====================
          Summary Cards
      ===================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="card bg-base-100 shadow p-4">
                    <h3 className="text-sm text-gray-500">Total Users</h3>
                    <p className="text-2xl font-bold">{summary.totalUsers}</p>
                </div>

                <div className="card bg-base-100 shadow p-4">
                    <h3 className="text-sm text-gray-500">Total Clubs</h3>
                    <p className="text-2xl font-bold">{summary.clubs.total}</p>
                    <p className="text-xs">
                        P:{summary.clubs.pending} | A:{summary.clubs.approved} | R:{summary.clubs.rejected}
                    </p>
                </div>

                <div className="card bg-base-100 shadow p-4">
                    <h3 className="text-sm text-gray-500">Memberships</h3>
                    <p className="text-2xl font-bold">{summary.totalMemberships}</p>
                </div>

                <div className="card bg-base-100 shadow p-4">
                    <h3 className="text-sm text-gray-500">Events</h3>
                    <p className="text-2xl font-bold">{summary.totalEvents}</p>
                </div>

                <div className="card bg-base-100 shadow p-4">
                    <h3 className="text-sm text-gray-500">Total Payments</h3>
                    <p className="text-2xl font-bold">৳ {summary.totalPayments}</p>
                </div>
            </div>

            {/* =====================
          Chart Section
      ===================== */}
            <div className="card bg-base-100 shadow p-4">
                <h2 className="text-lg font-semibold mb-4">
                    Memberships per Club
                </h2>

                <div className="w-full h-75">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={charts.membershipsPerClub}>
                            <XAxis dataKey="clubName" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="members" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
