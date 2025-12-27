import React from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const Home = () => {
    const axios = useAxiosSecure(); 
    const handleClick = () => {
         const result = axios.get('/rokeya'); 
         console.log(result);
    }
    return (
        <div>
            <button onClick={handleClick} className="btn btn-success btn-md hover:btn-accent">clicke me</button>
        </div>
    );
};

export default Home;