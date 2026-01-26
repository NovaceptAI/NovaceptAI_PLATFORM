import React from 'react';
import './BuiltToExtend.css';

const futureDomains = [
    'Health and wellness',
    'Living environments',
    'Personal productivity',
    'Other real-world decision systems'
];

const BuiltToExtend = () => {
    return (
        <section className="built-to-extend section">
            <div className="container">
                <div className="section-header">
                    <h2>Built to Extend Across Domains</h2>
                    <p className="text-large">Because all platforms share the same intelligence architecture, Novacept AI can extend into new domains without reinventing intelligence from scratch.</p>
                </div>

                <div className="future-content">
                    <p className="future-intro">Future platforms may apply the same system to:</p>
                    <ul className="future-domains">
                        {futureDomains.map((domain, index) => (
                            <li key={index}>{domain}</li>
                        ))}
                    </ul>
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
