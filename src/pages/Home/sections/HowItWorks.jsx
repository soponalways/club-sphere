import { motion } from "motion/react";
import {
    MdSearch,
    MdGroups,
    MdEventAvailable,
    MdPayment,
} from "react-icons/md";

const steps = [
    {
        id: 1,
        title: "Discover Clubs",
        description:
            "Browse local clubs based on your interests such as tech, sports, photography, and more.",
        icon: MdSearch,
    },
    {
        id: 2,
        title: "Join a Club",
        description:
            "Join free or paid clubs securely and become part of an active community.",
        icon: MdGroups,
    },
    {
        id: 3,
        title: "Attend Events",
        description:
            "Register for club events, meet new people, and grow your network.",
        icon: MdEventAvailable,
    },
    {
        id: 4,
        title: "Easy Payments",
        description:
            "Pay membership or event fees safely using secure payment integration.",
        icon: MdPayment,
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

const HowItWorks = () => {
    return (
        <section className="bg-base-200 py-16">
            <div className="max-w-7xl mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-3">
                        How ClubSphere Works
                    </h2>
                    <p className="text-base-content/80 max-w-2xl mx-auto">
                        Getting started with ClubSphere is simple. Follow these easy steps
                        to join clubs, attend events, and connect with communities.
                    </p>
                </div>

                {/* Steps */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-6
          "
                >
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.id}
                                variants={itemVariants}
                                className="bg-base-100 rounded-xl shadow p-6 text-center"
                            >
                                <div className="flex justify-center mb-4">
                                    <div className="bg-primary/10 p-4 rounded-full">
                                        <Icon className="text-primary text-3xl" />
                                    </div>
                                </div>

                                <h3 className="text-lg font-semibold mb-2">
                                    {step.title}
                                </h3>

                                <p className="text-sm text-base-content/80">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
