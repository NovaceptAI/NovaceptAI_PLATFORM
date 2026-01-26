import React from 'react';
import './WhyNovacept.css';

const WhyNovacept = () => {
    return (
        <section className="why-novacept section">
            <div className="container">
                <div className="section-header">
                    <h2>Why We Build This Way</h2>
                </div>

                <div className="philosophy-content">
                    <p className="lead-text">
                        Most AI systems optimize for output.<br/>
                        We optimize for understanding, continuity, and trust.
                    </p>
                    <p className="philosophy-text">
                        When intelligence influences real lives — pets, people, health, learning — it must be explainable, adaptive, and grounded in reality.
                    </p>
                    <p className="philosophy-text">
                        That's why we design systems, not shortcuts.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyNovacept;
