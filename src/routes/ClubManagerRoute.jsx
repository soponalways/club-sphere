import React, { useEffect, useState } from 'react';
import { getUserRole } from '../api/getUserRole';
import { Navigate } from 'react-router';

const ClubManagerRoute = ({children}) => {
    const [role, setRole] = useState("clubManager"); 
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
            
            {role === "clubManager" ? <div>{children}</div> : <>
                <Navigate to={'/forbidden'}></Navigate>
            </>}
        </div>
    );
};

export default ClubManagerRoute;