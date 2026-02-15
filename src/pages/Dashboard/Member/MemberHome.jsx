import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Loading from '../../../Components/share/Loading';

const MemberHome = () => {
    const axios = useAxiosSecure();
    const { user } = useAuth();
    const { data, isLoading } = useQuery({
        queryKey: ['member-home', user?.email],
        queryFn: async () => {
            const res = await axios.get(`/member/overview/${user?.email}`);
            return res.data.data
        }
    })
    if (isLoading) return <Loading />
    return (
        <div>
            {data && (
                <div className="p-4 md:p-6">
                    <h2 className="text-xl md:text-2xl font-bold mb-4">Welcome back, {user.displayName}!</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-base-200 p-4 rounded-lg shadow"></div>
                        <h3 className="text-lg font-semibold mb-2">Total Clubs Joined</h3>
                        <p className="text-3xl font-bold">{data.totalClubJoined}</p>
                        <div className="bg-base-200 p-4 rounded-lg shadow"></div>
                        <h3 className="text-lg font-semibold mb-2">Active Memberships</h3>
                        <p className="text-3xl font-bold">{data.totalEventsRegistered}</p>
                        <div className="bg-base-200 p-4 rounded-lg shadow"></div>
                        <h3 className="text-lg font-semibold mb-2">Total Payments count</h3>
                        <p className="text-3xl font-bold">{data.totalPaymentsCount}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MemberHome;