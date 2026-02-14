import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Loading from '../../../Components/share/Loading';

const MemberPayments = () => {
    const { user } = useAuth();
    const axios = useAxiosSecure();
    const { data: memberResult = [], isLoading } = useQuery({
        queryKey: ["membersPayment", user?.email],
        queryFn: async () => {
            const res = await axios.get(
                `/payments/member/${user?.email}`
            );
            return res.data;
        },
        enabled: !!user?.email,
    });
    const payments = memberResult?.data;
    // console.log({ payments });
    if (isLoading) return <Loading />
    return (
        <div className="p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold">My all Payments</h2>
                    <p className="text-sm opacity-70">
                        My all payments history — view details and explore activities.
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
                            <th>Amount</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Payment Date </th>
                            <th>Payment Time</th>
                        </tr>
                    </thead>

                    <tbody>
                        {payments?.length ? (
                            payments?.map((payment, i) => (
                                <tr key={payment._id}>
                                    <td>{i + 1}</td>
                                    <td className="font-semibold">{payment.clubName}</td>

                                    <td>
                                        {payment.amount === 0 ? (
                                            <span className="badge badge-success">Free</span>
                                        ) : (
                                            `$${payment.amount}`
                                        )}
                                    </td>

                                    <td>Card pay</td>

                                    <td>
                                        <span
                                            className={`badge ${payment.status === "approved"
                                                ? "badge-success"
                                                : payment.status === "pending"
                                                    ? "badge-warning"
                                                    : "badge-error"
                                                }`}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>
                                    <td>{payment.createdAt.split("T")[0]}</td>
                                    <td>{new Date(payment.createdAt).toLocaleTimeString()}</td>

                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="text-center py-6">
                                    No payments found!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MemberPayments;