import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import ClubCard from "../../../Components/share/ClubCard";



const FeaturedClubs = () => {
    const axios = useAxios();
    const fetchFeaturedClubs = async () => {
        const res = await axios.get("/featured/clubs");
        // console.log({ res });
        if (!res.status || res.status !== 200) {
            throw new Error("Failed to fetch featured clubs");
        }
        return res.data;
    };

    const {
        data: clubsRes = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["featuredClubs"],
        queryFn: fetchFeaturedClubs,
    });
    const clubs = clubsRes.data || [];
    return (
        <section className="py-16 bg-base-100">
            <div className="max-w-7xl mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Featured Clubs
                    </h2>
                    <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
                        Discover top clubs, explore activities, and join communities that
                        match your passion.
                    </p>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="text-center text-lg font-medium">
                        Loading featured clubs...
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="text-center text-red-500">
                        Failed to load clubs. Please try again.
                    </div>
                )}

                {/* Clubs Grid */}
                {!isLoading && !isError && (
                    <div
                        className="
              grid gap-6
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
            "
                    >
                        {clubs.map((club) => (
                            <ClubCard key={club._id} club={club} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedClubs;
