import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-left">
                        <img src="/novacept_lockup_transparent.png" alt="Novacept AI" className="footer-logo" />
                    </div>

                    <div className="footer-center">
                        <a href="#about">About</a>
                        <a href="#tools">Tools</a>
                        <a href="#docs">Docs</a>
                        <a href="#privacy">Privacy</a>
                    </div>

                    <div className="footer-right">
                        <span className="copyright">© {currentYear} Novacept</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
