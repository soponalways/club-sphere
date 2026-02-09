import { motion } from "motion/react";
import {
    MdPeople,
    MdPsychology,
    MdTrendingUp,
    MdEmojiEvents,
} from "react-icons/md";

const benefits = [
    {
        id: 1,
        title: "Meet Like-Minded People",
        description:
            "Connect with people who share your interests and passions in a friendly community.",
        icon: MdPeople,
    },
    {
        id: 2,
        title: "Learn & Grow Skills",
        description:
            "Gain hands-on experience, learn new skills, and grow personally and professionally.",
        icon: MdPsychology,
    },
    {
        id: 3,
        title: "Build Your Network",
        description:
            "Expand your social and professional network through regular meetups and events.",
        icon: MdTrendingUp,
    },
    {
        id: 4,
        title: "Exclusive Events & Opportunities",
        description:
            "Get access to members-only events, workshops, and special opportunities.",
        icon: MdEmojiEvents,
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

const WhyJoinClub = () => {
    return (
        <section className="bg-base-100 py-16">
            <div className="max-w-7xl mx-auto px-4">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-3">
                        Why Join a Club?
                    </h2>
                    <p className="text-base-content/80 max-w-2xl mx-auto">
                        Joining a club isn’t just about activities — it’s about community,
                        growth, and meaningful connections.
                    </p>
                </div>

                {/* Benefits */}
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
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div
                                key={benefit.id}
                                variants={itemVariants}
                                className="bg-base-200 rounded-xl shadow p-6 text-center"
                            >
                                <div className="flex justify-center mb-4">
                                    <div className="bg-secondary/10 p-4 rounded-full">
                                        <Icon className="text-secondary text-3xl" />
                                    </div>
                                </div>

                                <h3 className="text-lg font-semibold mb-2">
                                    {benefit.title}
                                </h3>

                                <p className="text-sm text-base-content/80">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default WhyJoinClub;
