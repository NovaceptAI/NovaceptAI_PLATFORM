import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <nav className={`navbar-floating ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-pill">
                <a href="#home" className="navbar-logo">
                    <img src="/novacept_icon_transparent.png" alt="Novacept AI" />
                </a>

                <div className={`navbar-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    <a href="#products">Products</a>
                    <a href="#services">Services</a>
                    <a href="#tools">Tools</a>
                    <a href="#about">About Us</a>
                </div>

                <a href="#platform" className="navbar-cta">Launch Platform</a>

                <button className="navbar-hamburger" onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
