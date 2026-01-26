import React from 'react';
import './HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Capture',
        description: 'Capture real-world inputs'
    },
    {
        number: '02',
        title: 'Structure',
        description: 'Structure information into usable form'
    },
    {
        number: '03',
        title: 'Interpret',
        description: 'Interpret meaning and context'
    },
    {
        number: '04',
        title: 'Act',
        description: 'Act with bounded, explainable decisions'
    },
    {
        number: '05',
        title: 'Learn',
        description: 'Learn from outcomes to improve over time'
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works section">
            <div className="container container-small">
                <div className="section-header">
                    <h2>How Intelligence Flows</h2>
                    <p className="text-large">Across all platforms, intelligence follows the same lifecycle:</p>
                    <p className="flow-sequence">Capture → Structure → Interpret → Act → Learn</p>
                </div>

                <div className="timeline">
                    <div className="timeline-line"></div>
                    <div className="steps stagger-children">
                        {steps.map((step, index) => (
                            <div key={index} className="step">
                                <div className="step-node"></div>
                                <div className="step-content">
                                    <p className="step-number">{step.number}</p>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="flow-note">This flow ensures intelligence is not static — it evolves through use.</p>
            </div>
        </section>
    );
};

export default HowItWorks;
