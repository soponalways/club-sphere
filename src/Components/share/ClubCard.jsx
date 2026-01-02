import { Link } from "react-router";

const ClubCard = ({ club }) => {
    const {
        _id,
        clubName,
        bannerImage,
        category,
        membershipFee,
    } = club;

    return (
        <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 h-full">
            <figure className="h-48 overflow-hidden">
                <img
                    src={bannerImage}
                    alt={clubName}
                    className="w-full h-full object-cover"
                />
            </figure>

            <div className="card-body flex flex-col">
                <h2 className="card-title">{clubName}</h2>
                <p className="text-sm opacity-80">{category}</p>

                <p className="text-sm mt-1">
                    {membershipFee === 0 ? (
                        <span className="badge badge-success">Free</span>
                    ) : (
                        <span className="badge badge-secondary">
                            ${membershipFee} / Membership
                        </span>
                    )}
                </p>

                <div className="mt-auto flex gap-2">
                    <Link
                        to={`/clubs/${_id}`}
                        className="btn btn-outline btn-sm w-1/2 hover:btn-secondary "
                    >
                        View
                    </Link>

                    <Link
                        to={`/clubs/join/${_id}`}
                        className="btn btn-primary btn-sm w-1/2 hover:btn-success "
                    >
                        Join
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ClubCard;
