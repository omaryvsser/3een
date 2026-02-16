import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
// Icons
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { totalItems } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const categories = [
        { name: "Today’s Deals", path: "/deals" },
        { name: "Mobile Phones", path: "/category/mobile-phones" },
        { name: "Electronics", path: "/category/electronics" },
        { name: "Fashion", path: "/category/fashion" },
        { name: "Home & Living", path: "/category/home-living" },
        { name: "Grocery", path: "/category/grocery" },
        { name: "Perfumes", path: "/category/perfumes" },
        { name: "Video Games", path: "/category/gaming" },
        { name: "Laptops", path: "/category/laptops" },
    ];

    const activeLink = "text-yellow-400 font-semibold";
    const normalLink = "text-white hover:text-yellow-300 transition-colors";

    return (
        <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-white flex flex-col leading-none">
                        <span>3een</span>
                        <span className="text-sm text-yellow-500 text-right">عيين</span>
                    </Link>

                    {/* Center - Desktop Menu */}
                    <div className="hidden md:flex flex-1 mx-8 relative group">
                        {/* Categories Dropdown Container for Desktop */}
                        <button
                            className="text-white hover:text-yellow-300 font-medium flex items-center gap-1"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                            Categories ▼
                        </button>

                        {isDropdownOpen && (
                            <div
                                className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded shadow-xl py-2 z-50 text-gray-800 dark:text-gray-200"
                                onMouseLeave={() => setIsDropdownOpen(false)}
                            >
                                {categories.map((cat) => (
                                    <NavLink
                                        key={cat.name}
                                        to={cat.path}
                                        className={({ isActive }) =>
                                            `block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-gray-100 dark:bg-gray-700 font-bold' : ''}`
                                        }
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        {cat.name}
                                    </NavLink>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Section */}
                    <div className="hidden md:flex items-center gap-6">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-3 pr-8 py-1 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-yellow-500"
                            />
                            <SearchIcon className="absolute right-2 top-1.5 text-gray-400 text-sm" fontSize="small" />
                        </div>

                        {/* Cart */}
                        <NavLink to="/cart" className="relative text-white hover:text-yellow-300">
                            <ShoppingCartIcon />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </NavLink>

                        {/* Auth */}
                        <div className="flex items-center gap-3 text-sm text-white">
                            <NavLink to="/login" className="hover:text-yellow-300">Sign In</NavLink>
                            <span className="text-gray-500">|</span>
                            <NavLink to="/register" className="hover:text-yellow-300">Register</NavLink>
                        </div>

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme} className="text-white hover:text-yellow-300">
                            {theme === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button onClick={toggleTheme} className="text-white">
                            {theme === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
                        </button>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Content */}
                {isMenuOpen && (
                    <div className="md:hidden mt-3 pb-4 space-y-3 bg-gray-900 text-white">
                        <div className="border-t border-gray-700 pt-3">
                            <p className="px-2 font-bold text-gray-400 mb-2">Categories</p>
                            {categories.map((cat) => (
                                <NavLink
                                    key={cat.name}
                                    to={cat.path}
                                    className={({ isActive }) => `block px-4 py-2 hover:bg-gray-800 ${isActive ? 'text-yellow-400' : ''}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {cat.name}
                                </NavLink>
                            ))}
                        </div>
                        <div className="border-t border-gray-700 pt-3 px-4 flex gap-4">
                            <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>Sign In</NavLink>
                            <NavLink to="/register" onClick={() => setIsMenuOpen(false)}>Register</NavLink>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
