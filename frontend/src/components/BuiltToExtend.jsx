import React, { useEffect, useRef } from 'react';
import './BuiltToExtend.css';

const futureDomains = [
    'Health and wellness',
    'Living environments',
    'Personal productivity',
    'Other real-world decision systems'
];

const BuiltToExtend = () => {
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
                document.body.classList.add('built-to-extend-active');
            } else {
                document.body.classList.remove('built-to-extend-active');
            }
        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        updatePowerState();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
            document.body.classList.remove('built-to-extend-active');
        };
    }, []);

    return (
        <section className="built-to-extend section" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2>Built to Extend Across Domains</h2>
                    <p className="text-large">Because all platforms share the same intelligence architecture, Novacept AI can extend into new domains without reinventing intelligence from scratch.</p>
                </div>

                <div className="future-content">
                    <p className="future-intro">Future platforms may apply the same system to:</p>
                    <div className="domain-grid">
                        {futureDomains.map((domain, index) => (
                            <div key={index} className="domain-card">
                                <span className="domain-dot"></span>
                                <span className="domain-name">{domain}</span>
                            </div>
                        ))}
                    </div>
                    <div className="extend-statement">
                        <p className="statement-line">The architecture remains constant.</p>
                        <p className="statement-line">The application evolves.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BuiltToExtend;
