import React, { useEffect, useRef } from 'react';
import './Footer.css';

const Footer = () => {
    const footerRef = useRef(null);
    const currentYear = new Date().getFullYear();

    useEffect(() => {
        const updatePowerState = () => {
            if (!footerRef.current) return;
            const rect = footerRef.current.getBoundingClientRect();
            const core = document.querySelector('.intelligence-core');
            const coreRect = core?.getBoundingClientRect();
            const center = coreRect ? coreRect.top + coreRect.height / 2 : window.innerHeight * 0.5;
            const inView = rect.top <= center && rect.bottom >= center;

            if (inView) {
                document.body.classList.add('footer-active');
            } else {
                document.body.classList.remove('footer-active');
            }
        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        updatePowerState();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
            document.body.classList.remove('footer-active');
        };
    }, []);

    return (
        <footer className="footer" ref={footerRef}>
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
