import React from 'react';
import './ClosingCTA.css';

const ClosingCTA = () => {
    return (
        <section className="closing-cta section">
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
