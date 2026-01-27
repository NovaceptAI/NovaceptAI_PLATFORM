import React from 'react';
import './WhatYouCanDo.css';

const WhatYouCanDo = () => {
    return (
        <section className="what-you-can-do section">
            <div className="container">
                <div className="section-header">
                    <h2>What We're Building</h2>
                    <p className="text-large">Intelligence platforms for real decisions — powered by a shared system of AI engines.</p>
                </div>

                <div className="content-block">
                    <div className="principles">
                        <span className="principle">Context-aware</span>
                        <span className="principle">Reasoning-first</span>
                        <span className="principle">Feedback-driven</span>
                    </div>
                </div>

                <div className="why-block">
                    <h3>Why We Build This Way</h3>
                    <p className="why-line">Most AI systems optimize for output.</p>
                    <p className="why-line">We optimize for understanding, continuity, and trust.</p>
                </div>
            </div>
        </section>
    );
};

export default WhatYouCanDo;
