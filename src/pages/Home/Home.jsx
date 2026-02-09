import React from 'react';
import HowItWorks from './sections/HowItWorks';
import WhyJoinClub from './sections/WhyJoinClub';
import Hero from './sections/Hero';
import FeaturedClubs from './sections/FeaturedClubs';

const Home = () => {
    return (
        <div>
            <Hero />
            <FeaturedClubs />
            <HowItWorks />
            <WhyJoinClub />
        </div>
    );
};

export default Home;