import { Link } from "react-router";
import { ShieldAlert } from "lucide-react"; 
const Forbidden = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            <div className="max-w-2xl w-full bg-base-100 shadow-xl rounded-xl p-8 text-center space-y-5">

                <div className="flex justify-center">
                    <div className="bg-error/10 rounded-full p-5">
                        <ShieldAlert className="text-error w-12 h-12" />
                    </div>
                </div>

                <h1 className="text-4xl font-bold text-error">403 — Forbidden</h1>

                <p className="text-base-content/80">
                    You don’t have permission to access this page.
                    The resource you’re trying to view is restricted or requires additional privileges.
                </p>

                <div className="text-left bg-base-300/40 p-4 rounded-lg">
                    <h2 className="font-semibold mb-2">Possible Reasons:</h2>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>You are not authorized to access this page</li>
                        <li>Your role does not allow this action</li>
                        <li>The content may belong to another user</li>
                        <li>Your access may have been removed or expired</li>
                    </ul>
                </div>

                <div className="flex flex-wrap gap-4 justify-center mt-4">
                    <Link to="/" className="btn btn-primary hover:btn-success">
                        Go to Home
                    </Link>

                    <Link to="/login" className="btn btn-outline hover:btn-secondary">
                        Login Again
                    </Link>
                </div>

                <p className="text-xs text-base-content/60 mt-3">
                    If you believe this is a mistake, please contact support or your administrator.
                </p>
            </div>
        </div>
    );
};

export default Forbidden;
