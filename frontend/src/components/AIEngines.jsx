import React, { useEffect, useRef, useState } from 'react';
import './AIEngines.css';

const engines = [
    {
        title: 'Context Engine',
        description: 'Understands the situation and history',
        detail: 'Builds a living map of goals, constraints, and evolving context.'
    },
    {
        title: 'Knowledge Engine',
        description: 'Retrieves relevant information when needed',
        detail: 'Finds the right sources at the right time, with provenance.'
    },
    {
        title: 'Reasoning Engine',
        description: 'Interprets complexity and trade-offs',
        detail: 'Tests hypotheses, weighs options, and explains the why.'
    },
    {
        title: 'Orchestration Engine',
        description: 'Turns insight into action',
        detail: 'Coordinates tools, tasks, and workflows across systems.'
    },
    {
        title: 'Learning Engine',
        description: 'Adapts based on outcomes and feedback',
        detail: 'Improves continuously through outcomes and user signals.'
    }
];

const AIEngines = () => {
    const sectionRef = useRef(null);
    const [isPowered, setIsPowered] = useState(false);

    useEffect(() => {
        const updatePowerState = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const inView = rect.top <= window.innerHeight * 0.6 && rect.bottom >= window.innerHeight * 0.4;

            setIsPowered(inView);

            if (inView) {
                document.body.classList.add('ai-engines-active');
            } else {
                document.body.classList.remove('ai-engines-active');
            }
        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        updatePowerState();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
            document.body.classList.remove('ai-engines-active');
        };
    }, []);

    return (
        <section
            className={`ai-engines section ${isPowered ? 'is-powered' : ''}`}
            id="engines"
            ref={sectionRef}
        >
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
                            <p className="engine-detail">{engine.detail}</p>
                        </div>
                    ))}
                </div>

                {/* <p className="architecture-note">This architecture allows intelligence to remain consistent, explainable, and reusable across platforms.</p> */}
            </div>
        </section>
    );
};

export default AIEngines;
