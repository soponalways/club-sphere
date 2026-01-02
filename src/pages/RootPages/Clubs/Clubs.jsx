import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import ClubCard from "../../../Components/share/ClubCard";

const Clubs = () => {
    const axios = useAxios(); 
    const { data: clubs = [], isLoading } = useQuery({
        queryKey: ["allClubs"],
        queryFn: async () => {
            const res = await axios.get(`/clubs`);
            return res.data.data;
        },
    });

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* Page Header */}
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold mb-2">Explore Clubs</h1>
                <p className="text-base-content/80 max-w-2xl mx-auto">
                    Discover and join local clubs based on your interests.
                    From tech communities to photography and sports clubs —
                    find your perfect match and connect with like-minded people.
                </p>
            </div>

            {/* Loading */}
            {isLoading && (
                <div className="flex justify-center py-20">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {/* Clubs Grid */}
            {!isLoading && (
                <div className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-6
        ">
                    {clubs.map((club) => (
                        <ClubCard key={club._id} club={club} />
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!isLoading && clubs.length === 0 && (
                <div className="text-center py-20 opacity-70">
                    No clubs available at the moment.
                </div>
            )}
        </div>
    );
};

export default Clubs;
