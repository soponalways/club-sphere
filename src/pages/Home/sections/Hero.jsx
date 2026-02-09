import { motion } from "motion/react";
import { Link } from "react-router";

const Hero = () => {
    return (
        <section
            className="relative min-h-[90vh] flex items-center justify-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ color: "green", scale: 0.97 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center text-white max-w-3xl mx-auto"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                        Discover Clubs. <br />
                        Join Communities. <br />
                        Create Experiences.
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 mb-8">
                        ClubSphere helps you discover local clubs, join like-minded
                        communities, and participate in exciting events — all in one place.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/clubs" className="btn btn-primary btn-lg">
                            Explore Clubs
                        </Link>

                        <Link to="/register" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-black">
                            Get Started
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
