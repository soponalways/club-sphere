import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6";
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="footer footer-center p-6 bg-base-200 text-base-content">
            <div className="space-y-1">
                <p className="font-semibold text-lg">Club Sphere</p>
                <p className="text-sm opacity-70">
                    Connecting clubs and events in one place.
                </p>

                <div className="flex items-center justify-center gap-2 text-sm opacity-70">
                    <FaEnvelope />
                    <span>support@clubsphere.com</span>
                </div>
            </div>

            <div className="flex gap-5 text-xl">
                <Link
                    to={'/'}
                    className="text-primary hover:scale-110 transition"
                    aria-label="GitHub"
                >
                    <FaGithub />
                </Link>

                <Link
                    to={'/'}
                    className="text-secondary hover:scale-110 transition"
                    aria-label="LinkedIn"
                >
                    <FaLinkedin />
                </Link>

                <Link
                    to={'/'}
                    className="text-success hover:scale-110 transition"
                    aria-label="X (Twitter)"
                >
                    <FaXTwitter />
                </Link>
            </div>

            <div>
                <p className="text-xs opacity-60">
                    © {new Date().getFullYear()} Club Sphere. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
