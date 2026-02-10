import React, { useEffect, useRef } from 'react';
import './ClosingCTA.css';

const ClosingCTA = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const updatePowerState = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const core = document.querySelector('.intelligence-core');
            const coreRect = core?.getBoundingClientRect();
            const center = coreRect ? coreRect.top + coreRect.height / 2 : window.innerHeight * 0.5;
            const inView = rect.top <= center && rect.bottom >= center;

            if (inView) {
                document.body.classList.add('closing-cta-active');
            } else {
                document.body.classList.remove('closing-cta-active');
            }
        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        updatePowerState();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
            document.body.classList.remove('closing-cta-active');
        };
    }, []);

    return (
        <section className="closing-cta section" ref={sectionRef}>
            <div className="container">
                <div className="cta-content">
                    <h2>Explore the Intelligence</h2>
                    <p className="cta-description">
                        Whether you're here for pet care, learning, or to understand how modern intelligence systems are built — you're entering a system designed for depth, not demos.
                    </p>

                    <div className="cta-buttons">
                        <a href="#platforms" className="btn btn-primary">Explore Platforms</a>
                        <a href="#engines" className="btn btn-secondary">View the Architecture</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ClosingCTA;
