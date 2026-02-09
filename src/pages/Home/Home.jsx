import React from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import HowItWorks from './sections/HowItWorks';

const Home = () => {
    const axios = useAxiosSecure();
    const handleClick = async () => {
        const result = await axios.get('/rokeya');
        const role = await axios.get('/role');

        console.log({ role, result });
    }
    return (
        <div>
            <button onClick={handleClick} className="btn btn-success btn-md hover:btn-accent">clicke me</button>

            <HowItWorks />
        </div>
    );
};

export default Home;