import React from 'react';
import './AIEngines.css';

const engines = [
    {
        title: 'Context Engine',
        description: 'Understands the situation and history'
    },
    {
        title: 'Knowledge Engine',
        description: 'Retrieves relevant information when needed'
    },
    {
        title: 'Reasoning Engine',
        description: 'Interprets complexity and trade-offs'
    },
    {
        title: 'Orchestration Engine',
        description: 'Turns insight into action'
    },
    {
        title: 'Learning Engine',
        description: 'Adapts based on outcomes and feedback'
    }
];

const AIEngines = () => {
    return (
        <section className="ai-engines section" id="engines">
            <div className="container">
                <div className="section-header">
                    <h2>Five AI Engines</h2>
                    <p className="text-large">All Novacept platforms are powered by the same underlying intelligence architecture — a set of specialized AI engines that work together.</p>
                    <p className="engines-intro">Each engine is responsible for a core aspect of intelligence:</p>
                </div>

                <div className="engines-grid stagger-children">
                    {engines.map((engine, index) => (
                        <div key={index} className="engine-card card">
                            <h3>{engine.title}</h3>
                            <p className="text-small">{engine.description}</p>
                        </div>
                    ))}
                </div>

                <p className="architecture-note">This architecture allows intelligence to remain consistent, explainable, and reusable across platforms.</p>
            </div>
        </section>
    );
};

export default AIEngines;
