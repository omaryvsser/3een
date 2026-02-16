import { Link } from 'react-router-dom';
// Icons
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import LanguageIcon from '@mui/icons-material/Language';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const categories = [
        { name: "Today’s Deals", path: "/deals" },
        { name: "Mobile Phones", path: "/category/mobile-phones" },
        { name: "Electronics", path: "/category/electronics" },
        { name: "Fashion", path: "/category/fashion" },
        { name: "Home & Living", path: "/category/home-living" },
        { name: "Grocery", path: "/category/grocery" },
        { name: "Video Games", path: "/category/gaming" },
        { name: "Perfumes", path: "/category/perfumes" },
    ];

    return (
        <footer className="bg-white dark:bg-[#1f2933] text-gray-800 dark:text-gray-200 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="container mx-auto px-4 py-8">

                {/* Main Footer Content: 3 Columns on Desktop, Stacked on Mobile */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Column 1: Brand & Description */}
                    <div className="flex flex-col space-y-4">
                        <Link to="/" className="text-3xl font-bold flex flex-col leading-none w-fit">
                            <span>3een</span>
                            <span className="text-sm text-yellow-500 text-right">عيين</span>
                        </Link>
                        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                            Your daily deals & essentials in one place. Experience premium shopping with the best prices.
                        </p>
                    </div>

                    {/* Column 2: Categories Links */}
                    <div className="flex flex-col space-y-4">
                        <h3 className="font-bold text-lg text-yellow-500 uppercase tracking-wide">Categories</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {categories.map((cat) => (
                                <Link
                                    key={cat.name}
                                    to={cat.path}
                                    className="text-sm hover:text-yellow-500 transition-colors"
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Contact & Support */}
                    <div className="flex flex-col space-y-4">
                        <h3 className="font-bold text-lg text-yellow-500 uppercase tracking-wide">Contact Us</h3>
                        <div className="flex flex-col space-y-3">
                            <a
                                href="mailto:omaryasser.og@gmail.com"
                                className="flex items-center gap-2 hover:text-yellow-500 transition-colors"
                            >
                                <EmailIcon fontSize="small" />
                                <span className="text-sm">omaryasser.og@gmail.com</span>
                            </a>
                            <a
                                href="https://github.com/omaryvsser"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-yellow-500 transition-colors"
                            >
                                <GitHubIcon fontSize="small" />
                                <span className="text-sm">GitHub</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/omar-yasser-734934379"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-yellow-500 transition-colors"
                            >
                                <LinkedInIcon fontSize="small" />
                                <span className="text-sm">LinkedIn</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-8 border-t border-gray-200 dark:border-gray-700"></div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">

                    {/* Copyright */}
                    <div className="text-gray-500 dark:text-gray-400">
                        &copy; 2026 3een Project. All rights reserved.
                    </div>

                    {/* Right Actions: Lang Switcher */}
                    <div className="flex items-center gap-6">

                        {/* Language Placeholder */}
                        <button className="flex items-center gap-1 hover:text-yellow-500 transition-colors">
                            <LanguageIcon fontSize="small" />
                            <span>EN / AR</span>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
