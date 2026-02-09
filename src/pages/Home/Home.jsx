import React from 'react';
import HowItWorks from './sections/HowItWorks';
import WhyJoinClub from './sections/WhyJoinClub';
import Hero from './sections/Hero';

const Home = () => {
    return (
        <div>
            <Hero />
            <HowItWorks />
            <WhyJoinClub />
        </div>
    );
};

export default Home;