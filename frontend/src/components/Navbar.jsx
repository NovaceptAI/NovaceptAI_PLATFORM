import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import './Navbar.css';

const navItems = [
    { label: 'NovaLab', path: '/novalab' },
    { label: 'Engines', path: '/engines' },
    { label: 'Platforms', path: '/platforms' },
    { label: 'Services', path: '/services' },
    { label: 'Research', path: '/research' },
    { label: 'About', path: '/about' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { user } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <nav className={`navbar-floating ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-inner">
                <div className="navbar-pill">
                    <Link to="/" className="navbar-logo">
                        <img src="/novacept_icon_transparent.png" alt="Novacept AI" />
                    </Link>

                    <div className={`navbar-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={location.pathname === item.path ? 'is-active' : ''}
                            >
                                {item.label}
                            </Link>
                        ))}
                        {/* Auth + CTA visible only inside the mobile menu */}
                        <Link to={user ? '/console' : '/login'} className="navbar-auth-mobile">
                            {user ? 'Console' : 'Sign in'}
                        </Link>
                        <Link to="/launch" className="navbar-cta-mobile">Early Access</Link>
                    </div>

                    <Link to={user ? '/console' : '/login'} className="navbar-signin">
                        {user ? 'Console' : 'Sign in'}
                    </Link>

                    <button className="navbar-hamburger" onClick={toggleMobileMenu} aria-label="Menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                {/* Standalone CTA — sits separate from the pill */}
                <Link to="/launch" className="navbar-cta">Early Access</Link>
            </div>
        </nav>
    );
};

export default Navbar;
