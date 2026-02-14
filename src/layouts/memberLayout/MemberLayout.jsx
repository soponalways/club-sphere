import React from 'react';
import { Outlet } from 'react-router';

const MemberLayout = () => {
    return (
        <div>
            <Outlet />
        </div>
    );
};

export default MemberLayout;