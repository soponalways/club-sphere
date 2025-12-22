import React from 'react';
import { Link } from 'react-router';

const Logo = () => {
    return (
        <div>
            <Link to={'/'} className='text-lg md:text-xl lg:text-2xl font-bold hover:text-success transform duration-300' >Club Sphere</Link>
        </div>
    );
};

export default Logo;