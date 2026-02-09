import { Link } from "react-router";
import { SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { getUserRole } from "../../api/getUserRole";

const NotFoundPage = () => {
    const [role, setRole] = useState("member");
    useEffect(() => {
        const fetchedRole = async () => {
            const result = await getUserRole();
            setRole(result)
        };
        fetchedRole();
    }, [setRole])

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            <div className="max-w-2xl w-full bg-base-100 shadow-xl rounded-xl p-8 text-center space-y-5">

                <div className="flex justify-center">
                    <div className="bg-warning/10 rounded-full p-5">
                        <SearchX className="text-warning w-12 h-12" />
                    </div>
                </div>

                <h1 className="text-4xl font-bold text-warning">404 — Page Not Found</h1>

                <p className="text-base-content/80">
                    The page you’re looking for doesn’t exist or may have been moved.
                </p>

                <div className="text-left bg-base-300/40 p-4 rounded-lg">
                    <h2 className="font-semibold mb-2">This might have happened because:</h2>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>You typed an incorrect URL</li>
                        <li>The page has been removed or renamed</li>
                        <li>The content you're trying to access is unavailable</li>
                    </ul>
                </div>

                <div className="flex flex-wrap gap-4 justify-center mt-4">
                    <Link to="/" className="btn btn-primary">
                        Go to Home
                    </Link>

                    <Link to={`/dashboard/${role === 'member' ? 'member' : role === 'clubManager' ? 'manager' : 'admin'}`} className="btn btn-outline">
                        Back to Dashboard
                    </Link>
                </div>

                <p className="text-xs text-base-content/60 mt-2">
                    If you think this is an error, please contact support.
                </p>
            </div>
        </div>
    );
};

export default NotFoundPage;
