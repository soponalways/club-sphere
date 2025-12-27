import React, { useEffect, useState } from 'react';
import { getUserRole } from '../../../api/getUserRole';
import { MdOutlineDashboard, MdEvent, MdPeople, MdPayment, MdGroups } from "react-icons/md";
import { Link } from 'react-router';


const AdminListItem = () => {
    const [role, setRole] = useState('member')
    useEffect(() => {
            const fetchedRole = async () => {
                const result = await getUserRole(); 
                setRole(result)
            };  
            fetchedRole(); 
         }, [setRole])
    return (
        <>
            <li>
                <Link to={`/`} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                    {/* Home icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                    <span className="is-drawer-close:hidden">Homepage</span>
                </Link>
            </li>
            <li>
                <Link
                    to={`/dashboard/${role}`}
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Overview"
                >
                    <MdOutlineDashboard className="my-1.5 inline-block size-4" />
                    <span className="is-drawer-close:hidden">Overview</span>
                </Link>
            </li>

            <li>
                <Link
                    to={`/dashboard/${role}/manage-users`}
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Manage Users"
                >
                    <MdPeople className="my-1.5 inline-block size-4" />
                    <span className="is-drawer-close:hidden">Manage Users</span>
                </Link>
            </li>

            <li>
                <Link
                    to={`/dashboard/${role}/manage-clubs`}
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="Manage Clubs"
                >
                    <MdGroups className="my-1.5 inline-block size-4" />
                    <span className="is-drawer-close:hidden">Manage Clubs</span>
                </Link>
            </li>

            <li>
                <Link
                    to={`/dashboard/${role}/view-payments`}
                    className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                    data-tip="View Payments"
                >
                    <MdPayment className="my-1.5 inline-block size-4" />
                    <span className="is-drawer-close:hidden">View Payments</span>
                </Link>
            </li>


        </>
    );
};

export default AdminListItem;