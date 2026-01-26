import React from 'react';
import './WhatYouCanDo.css';

const WhatYouCanDo = () => {
    return (
        <section className="what-you-can-do section">
            <div className="container">
                <div className="section-header">
                    <h2>What We're Building</h2>
                    <p className="text-large">Novacept AI builds intelligence platforms for real-life decision making — powered by a shared system of AI engines.</p>
                </div>

                <div className="content-block">
                    <p className="lead-text">
                        We don't build chatbots or AI demos.<br/>
                        We build systems that understand context, reason through complexity, and improve through feedback — across domains.
                    </p>
                    <p className="lead-text">
                        Our focus is not automation for its own sake, but intelligence that works reliably in the real world.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhatYouCanDo;
