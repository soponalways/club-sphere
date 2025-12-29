import React from 'react';
import { Outlet } from 'react-router';

const ClubManagerLayout = () => {
    return (
        <div>
            <Outlet />
        </div>
    );
};

export default ClubManagerLayout;