import React, { useEffect, useState } from 'react';
import { getUserRole } from '../api/getUserRole';
import { Navigate } from 'react-router';

const AdminRoute = ({ children }) => {
    const [role, setRole] = useState("admin");
    useEffect(() => {
        const fetchedRole = async () => {
            const result = await getUserRole();
            setRole(result)
        };
        fetchedRole();
    }, [setRole])
    return (
        <div>

            {role === "admin" ? <div>{children}</div> : <>
                <Navigate to={'/forbidden'}></Navigate>
            </>}
        </div>
    );
};

export default AdminRoute;