import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const navItems = [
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
                    {/* CTA visible inside mobile menu */}
                    <Link to="/launch" className="navbar-cta-mobile">Launch</Link>
                </div>

                <Link to="/launch" className="navbar-cta">Launch</Link>

                <button className="navbar-hamburger" onClick={toggleMobileMenu} aria-label="Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
