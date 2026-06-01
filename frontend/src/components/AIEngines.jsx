import React, { useEffect, useRef, useState } from 'react';
import './AIEngines.css';

const sharedCognitiveFramework = [
    { name: 'Context' },
    { name: 'Knowledge' },
    { name: 'Reasoning' },
    { name: 'Orchestration' },
    { name: 'Learning' }
];

const domainEngines = [
    {
        name: 'ATOM',
        title: 'Research & Knowledge Intelligence',
        description: 'Structures unstructured information into evidence, timelines, and connected concepts for deep research.',
        color: '#8B9CFF',
        icon: '🔬'
    },
    {
        name: 'AURUM',
        title: 'Financial & Decision Intelligence',
        description: 'Models scenarios, constraints, and trade-offs to support decisions under uncertainty.',
        color: '#FFD166',
        icon: '💰'
    },
    {
        name: 'VITA',
        title: 'Biological & Health Intelligence',
        description: 'Applies safety-first reasoning to biological systems using causal and ethical constraints.',
        color: '#06FFA5',
        icon: '🧬'
    },
    {
        name: 'NUTRA',
        title: 'Nutrition & Food Systems Intelligence',
        description: 'Evaluates ingredients, nutrients, and safety constraints to model balanced nutrition over time.',
        color: '#FF9B71',
        icon: '🥗'
    },
    {
        name: 'MOTUS',
        title: 'Performance & Movement Intelligence',
        description: 'Models physical load, recovery, and progression to reason about performance over time.',
        color: '#FF6B9D',
        icon: '⚡'
    },
    {
        name: 'LOGOS',
        title: 'Reasoning & Ethics Intelligence',
        description: 'Governs explanation depth, ethical boundaries, and responsible reasoning behavior.',
        color: '#C4B5D6',
        icon: '🧠'
    },
    {
        name: 'NEXUS',
        title: 'Orchestration & Context Intelligence',
        description: 'Coordinates context, memory, and tasks across engines to maintain coherent system behavior.',
        color: '#A0D2FF',
        icon: '🔗'
    }
];


const AIEngines = () => {
    const sectionRef = useRef(null);
    const rafRef = useRef(null);
    const [isPowered, setIsPowered] = useState(false);
    const [flippedCards, setFlippedCards] = useState(new Set());

    useEffect(() => {
        const updatePowerState = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();

            const coreWrapper = document.querySelector('.intelligence-core-wrapper');
            let inView = false;

            if (coreWrapper) {
                const coreRect = coreWrapper.getBoundingClientRect();
                const coreX = coreRect.left;
                const coreY = coreRect.top;
                inView = coreX >= rect.left && coreX <= rect.right && coreY >= rect.top && coreY <= rect.bottom;
            } else {
                // Fallback only if core is temporarily unavailable in DOM.
                inView = rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5;
            }

            setIsPowered(inView);

            if (inView) {
                document.body.classList.add('ai-engines-active');
            } else {
                document.body.classList.remove('ai-engines-active');
            }
        };

        const tick = () => {
            updatePowerState();
            rafRef.current = window.requestAnimationFrame(tick);
        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        tick();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
            if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
            document.body.classList.remove('ai-engines-active');
        };
    }, []);

    const handleEngineClick = (engineName, index, event) => {
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            // On mobile: first click flips, second click (when flipped) navigates
            if (!flippedCards.has(index)) {
                event.preventDefault();
                // Close all other cards and open only this one
                setFlippedCards(new Set([index]));
            } else {
                // Card is already flipped, navigate to engine page
                window.location.href = `/engines/${engineName.toLowerCase()}`;
            }
        } else {
            // On desktop: hover flips, click navigates
            window.location.href = `/engines/${engineName.toLowerCase()}`;
        }
    };

    return (
        <section
            className={`ai-engines section ${isPowered ? 'is-powered' : ''}`}
            id="engines"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-header">
                    <h2>NovaLab Intelligence Architecture</h2>
                    <p className="text-large">A shared cognitive framework + domain engines built on top.</p>
                </div>

                {/* Shared Cognitive Framework */}
                <div className="framework-section">
                    <h3 className="subsection-title">Shared Cognitive Framework</h3>
                    <div className="framework-grid">
                        {sharedCognitiveFramework.map((item, index) => (
                            <div key={index} className="framework-chip">
                                {item.name}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Domain Engines */}
                <div className="engines-section">
                    <h3 className="subsection-title">Domain Engines</h3>
                    <div className="engines-orbital">
                        {domainEngines.map((engine, index) => (
                            <div 
                                key={index} 
                                className={`engine-hex ${flippedCards.has(index) ? 'is-flipped' : ''}`}
                                onClick={(e) => handleEngineClick(engine.name, index, e)}
                                style={{
                                    '--engine-color': engine.color,
                                    '--engine-delay': `${index * 0.1}s`
                                }}
                            >
                                <div className="hex-inner">
                                    <div className="hex-front" data-title={engine.title}>
                                        <div className="engine-icon">{engine.icon}</div>
                                        <div className="engine-name">{engine.name}</div>
                                        <div className="engine-hover-indicator">→</div>
                                    </div>
                                    <div className="hex-back">
                                        <h4 className="engine-title">{engine.title}</h4>
                                        <p className="engine-description">{engine.description}</p>
                                        <button className="engine-go-btn">Go →</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="architecture-note">
                    Every engine uses the same framework, but applies domain-specific constraints and evaluation logic.
                </p>
            </div>
        </section>
    );
};

export default AIEngines;
