import React, { useEffect, useState } from 'react';
import { getUserRole } from '../api/getUserRole';
import { Navigate } from 'react-router';

const MemberRoute = ({ children }) => {
    const [role, setRole] = useState("member");
    useEffect(() => {
        const fetchedRole = async () => {
            const result = await getUserRole();
            setRole(result)
        };
        fetchedRole();
    }, [setRole])
    // clubManager
    return (
        <div>

            {role === "member" ? <div>{children}</div> : <>
                <Navigate to={'/forbidden'}></Navigate>
            </>}
        </div>
    );
};

export default MemberRoute;