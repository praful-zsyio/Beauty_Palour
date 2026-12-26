import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiLogOut, FiCalendar, FiChevronDown } from 'react-icons/fi';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';
import './Navbar.css';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Academy', path: '/academy' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const userMenuRef = useRef(null);

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            const threshold = isHome ? Math.max(80, window.innerHeight - 80) : 24;
            setIsScrolled(window.scrollY > threshold);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    useEffect(() => {
        setIsMobileOpen(false);
        setIsUserMenuOpen(false);
    }, [location]);

    useEffect(() => {
        document.body.style.overflow = isMobileOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileOpen]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    const isLight = !isMobileOpen && (isScrolled || !isHome);

    return (
        <>
            <header className={`navbar ${isLight ? 'light' : 'dark'} ${isMobileOpen ? 'menu-open' : ''}`}>
                <div className="nav-container">
                    {/* Left: Architectural 3-bar burger + primary action */}
                    <div className="nav-left">
                        <button
                            className={`burger-btn ${isMobileOpen ? 'open' : ''}`}
                            onClick={() => setIsMobileOpen((v) => !v)}
                            aria-label="Toggle menu"
                            aria-expanded={isMobileOpen}
                        >
                            <span />
                            <span />
                            <span />
                        </button>

                        <Link to="/book" className="nav-book-link">
                            Book Now
                        </Link>
                    </div>

                    {/* Center: Subtle wide uppercase links on desktop */}
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                >
                                    {link.name}
                                    <span className="nav-link-line" />
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Right: Wordmark + Account */}
                    <div className="nav-right">
                        {user ? (
                            <div className="user-menu" ref={userMenuRef}>
                                <button
                                    className="user-trigger"
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    aria-label="Account menu"
                                >
                                    <span className="user-avatar">
                                        {user.name?.charAt(0).toUpperCase()}
                                    </span>
                                    <FiChevronDown
                                        size={13}
                                        style={{
                                            transform: isUserMenuOpen ? 'rotate(180deg)' : 'none',
                                            transition: 'transform 0.25s',
                                        }}
                                    />
                                </button>
                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <motion.div
                                            className="user-dropdown"
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 6 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className="user-info">
                                                <p className="user-name">{user.name}</p>
                                                <p className="user-email">{user.email}</p>
                                            </div>
                                            <Link to="/dashboard" className="dropdown-item">
                                                <FiUser size={14} /> My Dashboard
                                            </Link>
                                            <Link to="/book" className="dropdown-item">
                                                <FiCalendar size={14} /> Book Appointment
                                            </Link>
                                            <button className="dropdown-item danger" onClick={handleLogout}>
                                                <FiLogOut size={14} /> Sign Out
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className="nav-auth-link">
                                Sign In
                            </Link>
                        )}

                        <Link to="/" className="nav-logo">
                            <span className="logo-name">Shivani</span>
                            <span className="logo-sub">Beauty & Academy</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Full-screen dark wipe-down overlay menu */}
            <div className={`menu-overlay ${isMobileOpen ? 'open' : ''}`} aria-hidden={!isMobileOpen}>
                <div className="menu-overlay-inner">
                    <nav className="menu-overlay-links">
                        {navLinks.map((link, i) => (
                            <div className="menu-link-mask" key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) => `menu-overlay-link ${isActive ? 'active' : ''}`}
                                    style={{ transitionDelay: isMobileOpen ? `${0.14 + i * 0.055}s` : '0s' }}
                                    onClick={() => setIsMobileOpen(false)}
                                >
                                    {link.name}
                                </NavLink>
                            </div>
                        ))}
                    </nav>

                    <div className="menu-overlay-footer">
                        <Link to="/book" className="btn btn-brass" onClick={() => setIsMobileOpen(false)}>
                            <FiCalendar size={14} /> Book Now
                        </Link>
                        {!user ? (
                            <Link to="/login" className="btn btn-ghost" onClick={() => setIsMobileOpen(false)}>
                                Sign In
                            </Link>
                        ) : (
                            <>
                                <Link to="/dashboard" className="btn btn-ghost" onClick={() => setIsMobileOpen(false)}>
                                    <FiUser size={14} /> My Dashboard
                                </Link>
                                <button className="btn btn-ghost" onClick={handleLogout}>
                                    <FiLogOut size={14} /> Sign Out
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
